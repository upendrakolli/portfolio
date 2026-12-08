// Tools the chatbot can call. The server declares them to Gemini; the browser
// runs them (scrolling, opening a project's description, showing cards in the chat).
import { projects, sections } from "../data/profile";

export const projectIds = projects.map((p) => p.id);

export const toolDeclarations = [
  {
    name: "navigate_to_section",
    description:
      "Open (scroll to and highlight) the section of the portfolio that answers the visitor's question. Call this whenever a question is about his projects in general, experience or education, skills, how he builds systems, an introduction to him, or contact — not only when they ask to be taken there.",
    parametersJsonSchema: {
      type: "object",
      properties: {
        section: {
          type: "string",
          enum: [...sections],
          description:
            "top = intro, projects = project list, pipeline = 'How I build' diagram, experience = work and education timeline, skills = skills list, contact = contact details",
        },
      },
      required: ["section"],
    },
  },
  {
    name: "open_project",
    description:
      "Scroll to one of Upendra's projects and open its full description. Use when the visitor asks about, or wants to see, a specific project.",
    parametersJsonSchema: {
      type: "object",
      properties: {
        project: { type: "string", enum: projectIds, description: "Project id" },
      },
      required: ["project"],
    },
  },
  {
    name: "show_contact",
    description: "Show Upendra's email and LinkedIn as a card in the chat. Use when the visitor wants to contact or hire him.",
    parametersJsonSchema: { type: "object", properties: {} },
  },
  {
    name: "download_resume",
    description: "Show a button in the chat to download Upendra's resume PDF. Use when the visitor asks for his resume or CV.",
    parametersJsonSchema: { type: "object", properties: {} },
  },
];

export type ToolCall =
  | { name: "navigate_to_section"; args: { section: (typeof sections)[number] } }
  | { name: "open_project"; args: { project: string } }
  | { name: "show_contact"; args: Record<string, never> }
  | { name: "download_resume"; args: Record<string, never> };

/** Validate a call coming back from the model; returns null if it is not one we allow. */
export function checkToolCall(name: string | undefined, args: unknown): ToolCall | null {
  const a = (args ?? {}) as Record<string, unknown>;
  switch (name) {
    case "navigate_to_section":
      return typeof a.section === "string" && (sections as readonly string[]).includes(a.section)
        ? { name, args: { section: a.section as (typeof sections)[number] } }
        : null;
    case "open_project":
      return typeof a.project === "string" && projectIds.includes(a.project) ? { name, args: { project: a.project } } : null;
    case "show_contact":
    case "download_resume":
      return { name, args: {} };
    default:
      return null;
  }
}
