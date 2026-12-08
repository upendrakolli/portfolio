# Portfolio Website: Implementation Plan (v2)

Portfolio site for Kolli Upendra, Machine Learning Engineer. Source material is in `docs/`: `Kolli_Upendra_Resume.pdf` and `photo.jpg`.

## Status
- **v1 built** (not yet run): Astro one-page site with a hero pipeline graphic, projects, experience and education, skills, contact.
- **v2 code written** (not yet run): new colours, a round photo in the hero, entrance motion, compact project tiles that open details, and an agentic Gemini chatbot. Next: phase 6 (run locally and test), then phase 7 (deploy).

---

## What changes in v2

### 1. Colours: no green
White base with light blue and lavender, and a lavender-to-red accent for the things that matter (buttons, the active state, the chatbot).

| Token | Light | Dark | Used for |
|---|---|---|---|
| Background | `#ffffff` | `#13122a` (deep indigo) | page |
| Sky (light blue) | `#e7f0ff` | `#1b2142` | hero wash, panels |
| Blue | `#5b8def` | `#8fb2ff` | links, pipeline line |
| Lavender | `#b8a6f2` | `#c9bbff` | rings, tiles, highlights |
| Lavender soft | `#f1edff` | `#221f44` | cards, chat bubbles |
| Accent red | `#e5486b` | `#ff6b8a` | primary buttons, moving query dot |
| Accent gradient | lavender → red (`#b8a6f2 → #e5486b`) | same | photo ring, chat button, button hover |
| Ink | `#1d1b3a` | `#ecebff` | text |

The pipeline graphic stays but is recoloured: a blue line, white stations, and the red dot travelling along it.

### 2. Hero with a round photo
- **Laptop:** name, role, summary and buttons on the left. The round photo sits on the right, toward the centre rather than against the edge, about 300–340px wide.
- **Photo styling:** circular crop centred on the face and shoulders, a lavender-to-red gradient ring, and a soft light-blue blob behind it for depth.
- **Phone:** photo on top (about 160px), then name and text, then the buttons.
- **Image handling:** `photo.jpg` is optimised with Astro's `<Image>` (WebP, two sizes) so it loads fast. It gets proper `alt` text.
- The pipeline graphic moves to its own band just below the hero, titled "How I build".

### 3. Motion: a gentle entrance instead of everything appearing at once
- **On page load**, in order with about 80ms between each: nav fades in, then the name slides up, then role, summary and buttons. The photo scales up from 96% to 100% while its gradient ring draws around it.
- **On scroll**, each section fades in and rises about 16px as it enters view, with cards staggered.
- Durations of 400–600ms with ease-out, so it feels smooth, not slow.
- **Safe by default:** without JavaScript, content is visible straight away. JavaScript only adds the hidden starting state, so nothing can get stuck invisible.
- **Reduced motion:** for visitors whose system is set to reduce motion, everything appears instantly and the pipeline dot stays still.

### 4. Projects: compact tiles that open details
- **Grid of tiles**, each showing only an **icon**, the **project name** and **one line** on what it does:
  - DotAI: one AI assistant for Web, WhatsApp, Telegram and Messenger
  - Intervyoo: AI interviews that evaluate candidates automatically
  - Evolution U: personalised learning journeys driven by RAG
  - ChargeMeter: a voice and text assistant for EV drivers
- **Click or press Enter** on a tile and a popup opens with the full description: the problem, what was built, and the tech used.
- Popup details: built on the native `<dialog>` element. Closes on Esc, the close button or a click outside. Focus returns to the tile afterwards.
- Each project gets a shareable link (e.g. `#project-dotai`) that opens its popup directly. The chatbot uses the same links.
- Icons are custom SVGs in the new palette, one per project.

### 5. Agentic chatbot: "Ask about Upendra"
**What visitors see**
- A round gradient button at the bottom right. It opens a chat panel (full screen on phones).
- Suggested questions to start: "What does he work on?", "Tell me about Intervyoo", "What's his tech stack?", "How do I contact him?"
- Answers stream in word by word.

**What makes it agentic.** The bot can do things on the page as well as answer:

| Tool | What it does |
|---|---|
| `navigate_to_section` | Scrolls to Projects, Experience, Skills or Contact and highlights it |
| `open_project` | Opens a project's popup (DotAI, Intervyoo, Evolution U, ChargeMeter) |
| `download_resume` | Shows a download button for the resume PDF |
| `show_contact` | Shows email (with a copy button) and LinkedIn as a card in the chat |

Example: someone asks "show me his interview project" and gets a short answer while the Intervyoo popup opens.

**How it works**
```
Browser chat panel ──► /api/chat (serverless function) ──► LLM with tool calling
       ▲                         │
       └── streamed text + tool calls; the page runs the tools
```
- **Knowledge:** the bot's instructions include everything in `profile.ts` and the resume. That content is small, so a vector database isn't needed. An optional later step is a small RAG version as a showcase, since RAG is your specialty.
- **Server endpoint:** an Astro API route, `src/pages/api/chat.ts`. The page stays static and only this endpoint runs on the server.
- **API key:** kept in an environment variable on the host (`GEMINI_API_KEY` or `ANTHROPIC_API_KEY`). It never reaches the browser.
- **Guardrails:**
  - Answers only about you and your work. Other topics get a polite redirect.
  - Never invents experience, numbers or employers. If something isn't in your data, it says so and suggests emailing you.
  - Messages capped at 500 characters, the conversation at 20 turns, plus a simple per-visitor rate limit to keep costs low.
  - If the API fails, it shows your email instead of an error.

### 6. Hosting change
The chatbot needs one server function, so the site moves from pure static to **Vercel with the `@astrojs/vercel` adapter**. The free tier covers this. The API key is set in Vercel's environment variables.

---

## Updated folder layout
```
portfolio/app/
├── docs/                      PLAN.md, resume PDF, original photo
├── public/                    favicon.svg, resume.pdf
├── src/
│   ├── assets/photo.jpg       ← optimised at build time
│   ├── data/profile.ts        ← all content (+ one-line project summaries)
│   ├── components/
│   │   ├── Nav, Hero (+ photo), PipelineGraphic, Experience, Skills, Contact
│   │   ├── ProjectTile, ProjectDialog, ProjectIcon
│   │   ├── ChatWidget         ← floating button + panel + tool runner
│   │   └── Reveal             ← scroll/entrance motion helper
│   ├── lib/chat-tools.ts      ← tool definitions shared by client and server
│   ├── pages/
│   │   ├── index.astro
│   │   └── api/chat.ts        ← LLM call, tools, guardrails
│   └── styles/global.css      ← new colour tokens
└── astro.config.mjs           ← Vercel adapter
```

## Phases
1. **Restyle:** new colour tokens, remove green, recolour the pipeline and the icons.
2. **Hero:** round photo with gradient ring, centre-right on laptop, stacked on phone.
3. **Motion:** entrance sequence and scroll reveals, with the reduced-motion fallback.
4. **Projects:** tiles with icon, name and one line, plus the popup and shareable links.
5. **Chatbot:** widget UI, then the `/api/chat` endpoint, then tool calling, then guardrails.
6. **Run locally and test:** `npm run dev`, check phone and laptop widths and both themes, and try the bot.
7. **Deploy:** GitHub, then Vercel, then add the API key env var, then the domain.

---

## Decided
- **Chatbot model:** Gemini free tier, default `gemini-3.5-flash-lite` (stable, supports function calling). It can be changed with the `GEMINI_MODEL` env var. Free-tier prompts may be used by Google to improve its products; the bot only handles public resume content.
- **Knowledge:** the resume content goes straight into the system prompt. No RAG or vector database.
- **Scope:** answers only from the resume. Anything else gets a polite redirect.
- **Chatbot name:** "Ask about Upendra".
- **Photo:** keep the current `photo.jpg` for now; replace it later.
- Phone number stays off the public site; email and LinkedIn only.
- No GitHub link until a profile URL is provided.
- No green anywhere; palette is white, light blue and lavender with a lavender-to-red accent.
