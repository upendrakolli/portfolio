// POST /api/chat — streams the assistant's reply as newline-delimited JSON:
//   {"type":"text","text":"..."}            a piece of the answer
//   {"type":"tool","name":"...","args":{}}  an action for the browser to run
//   {"type":"error","message":"..."}        something went wrong
//   {"type":"done"}
// Runs on demand (serverless); the rest of the site stays static.
import type { APIRoute } from "astro";
import { GoogleGenAI, type Content, type Part } from "@google/genai";
import { systemPrompt } from "../../lib/knowledge";
import { toolDeclarations, checkToolCall } from "../../lib/chat-tools";

export const prerender = false;

const MODEL = process.env.GEMINI_MODEL || import.meta.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const API_KEY = process.env.GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY;

const MAX_TURNS = 20; // messages kept from the conversation
const MAX_USER_CHARS = 500;
const MAX_STEPS = 3; // model → tools → model rounds per request

// Best-effort per-visitor rate limit (per server instance): 15 requests / 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 15;
const hits = new Map<string, { n: number; reset: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || h.reset < now) {
    hits.set(ip, { n: 1, reset: now + WINDOW_MS });
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
    return false;
  }
  h.n += 1;
  return h.n > LIMIT;
}

type InMsg = { role: "user" | "assistant"; text: string };

function parseMessages(body: unknown): InMsg[] | null {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const msgs: InMsg[] = [];
  for (const m of raw.slice(-MAX_TURNS)) {
    const role = (m as InMsg)?.role;
    const text = (m as InMsg)?.text;
    if ((role !== "user" && role !== "assistant") || typeof text !== "string") return null;
    const t = text.trim().slice(0, role === "user" ? MAX_USER_CHARS : 2000);
    if (t) msgs.push({ role, text: t });
  }
  // Gemini expects the conversation to start with the user and end with the user
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  return msgs;
}

const json = (data: unknown, status: number) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!API_KEY) return json({ error: "The assistant isn't configured yet." }, 503);

  let ip = "unknown";
  try { ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || clientAddress || "unknown"; } catch { /* no address */ }
  if (limited(ip)) return json({ error: "Too many messages. Please try again in a few minutes." }, 429);

  let messages: InMsg[] | null = null;
  try { messages = parseMessages(await request.json()); } catch { /* bad JSON */ }
  if (!messages) return json({ error: "Invalid request." }, 400);

  const contents: Content[] = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.text }],
  }));

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const enc = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (obj: unknown) => controller.enqueue(enc.encode(JSON.stringify(obj) + "\n"));
      try {
        for (let step = 0; step < MAX_STEPS; step++) {
          const res = await ai.models.generateContentStream({
            model: MODEL,
            contents,
            config: {
              systemInstruction: systemPrompt,
              tools: [{ functionDeclarations: toolDeclarations }],
              temperature: 0.3,
              maxOutputTokens: 1200,
            },
          });

          // Keep every part the model sends (including thought signatures) so the
          // follow-up request after tool calls is accepted.
          const modelParts: Part[] = [];
          const calls: { id?: string; name: string; args: Record<string, unknown> }[] = [];

          for await (const chunk of res) {
            for (const part of chunk.candidates?.[0]?.content?.parts ?? []) {
              modelParts.push(part);
              if (part.functionCall) {
                calls.push({ id: part.functionCall.id, name: part.functionCall.name ?? "", args: part.functionCall.args ?? {} });
              } else if (part.text && !part.thought) {
                send({ type: "text", text: part.text });
              }
            }
          }

          if (!calls.length) break;

          const responses: Part[] = calls.map((c) => {
            const ok = checkToolCall(c.name, c.args);
            if (ok) send({ type: "tool", name: ok.name, args: ok.args });
            return {
              functionResponse: {
                id: c.id,
                name: c.name,
                response: ok
                  ? { result: "Done. The visitor's page has been updated." }
                  : { error: "Unknown tool or invalid arguments." },
              },
            };
          });
          contents.push({ role: "model", parts: modelParts });
          contents.push({ role: "user", parts: responses });
        }
        send({ type: "done" });
      } catch (err) {
        console.error("[chat] Gemini error:", err);
        send({ type: "error", message: "I couldn't reach the assistant just now." });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
};
