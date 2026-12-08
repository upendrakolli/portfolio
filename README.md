# Kolli Upendra: Portfolio

A one-page portfolio built with [Astro](https://astro.build), with an agentic Gemini chatbot ("Ask about Upendra").
Pages are static; only the chat endpoint runs on the server (a Vercel serverless function).

## Run locally
```bash
cd kickku/portfolio/app
npm install                  # first time only
copy .env.example .env       # Windows (macOS/Linux: cp .env.example .env), then paste your key
npm run dev                  # http://localhost:4321
```
Get a free Gemini API key at https://aistudio.google.com/apikey. Without a key the site still works, but the chatbot replies with your contact details instead of an answer.

```bash
npm run build    # production build
npm run preview  # serve the build locally
```

## Edit content
Everything lives in **`src/data/profile.ts`**: name, summary, projects (with one-line `tagline`s), timeline, skills, pipeline stations and chatbot settings.
The chatbot's knowledge is built from the same file (`src/lib/knowledge.ts`), so the bot and the page always agree.

- `github`: add your GitHub URL to show the button
- `formEndpoint`: paste a Formspree URL to show a contact form. If it's empty, a "Quick question?" chat card shows instead
- **Photo:** replace `src/assets/photo.jpg`. If the face isn't centred in the circle, adjust `width / left / top` on `.photo img` in `src/components/Hero.astro`, and the same three numbers on `.chat .av img` in `ChatWidget.astro`
- **Resume:** replace both `public/resume.pdf` (download) and `docs/Kolli_Upendra_Resume.pdf`

## Chatbot
- `src/pages/api/chat.ts`: calls Gemini (default `gemini-3.5-flash-lite`, override with `GEMINI_MODEL`), streams the reply, runs up to 3 tool rounds, rate-limits each visitor (15 messages per 10 minutes) and caps message length
- `src/lib/chat-tools.ts`: tools the bot can use: `navigate_to_section`, `open_project`, `show_contact`, `download_resume`
- `src/lib/knowledge.ts`: system prompt and rules: answer only from the resume, stay on topic, no invented facts, no phone number
- `src/components/ChatWidget.astro`: the floating button, chat panel, and the browser side that runs the tools

Note: on Gemini's free tier, Google may use prompts to improve its products. The bot only handles public resume content.

## Structure
```
docs/                        PLAN.md, resume, original photo
public/                      favicon.svg, resume.pdf
src/
  assets/photo.jpg           portrait (optimised at build)
  data/profile.ts            all content
  lib/                       chat-tools.ts, knowledge.ts
  layouts/Base.astro         <head>, SEO, motion bootstrap, scroll reveal
  components/
    Nav, Hero, HowIBuild (+ PipelineGraphic), Experience, Skills, Contact
    Projects (tiles + popups), ProjectIcon, ProjectArt
    ChatWidget
  pages/index.astro
  pages/api/chat.ts          serverless chat endpoint
  styles/global.css          colours (white, light blue, lavender, lavender→red), type, motion
```

## Deploy (Vercel)
1. Set `site` in `astro.config.mjs` to your real URL
2. Push to GitHub, then import the repo at vercel.com. Set the **Root Directory** to `kickku/portfolio/app` if the repo root is higher up
3. In Vercel, go to Project, then Settings, then Environment Variables, and add `GEMINI_API_KEY`
4. Optional: add `public/og-image.png` (1200×630) and set `HAS_OG_IMAGE = true` in `src/layouts/Base.astro`
