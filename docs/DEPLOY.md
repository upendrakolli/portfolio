# Deployment Plan: Free and No Maintenance

Goal: put the portfolio online for **₹0 a year**, with **nothing to maintain**. You only touch it when you want to change something.

## The setup
| Piece | Service | Cost | Why it needs no maintenance |
|---|---|---|---|
| Code | **GitHub** (private repo) | Free | Stores the code. Each push triggers a deploy |
| Hosting + chat server | **Vercel Hobby** | Free | Builds and deploys on every push, HTTPS included, nothing to patch or restart |
| Chatbot AI | **Gemini API free tier** (`gemini-3.5-flash-lite`) | Free | No billing account, so it **can't** charge you. Over the limit, the bot shows your contact details instead |
| Address | `kolliupendra.vercel.app` (and optionally `upendra.is-a.dev`) | Free | Renews automatically, nothing to pay or renew |
| Search | Google Search Console | Free | One-time setup |

What it costs in total: **₹0**. The only optional cost is a custom domain later (about ₹500–900 a year for `.in`).

---

## Step 1: Check it builds locally (5 min)
```powershell
cd "C:\personal projects\kickku\portfolio\app"
npm run build
npm run preview
```
Open http://localhost:4321 and click through: projects, the chatbot, the resume download. If `npm run build` shows errors, fix them before deploying.

## Step 2: Set the live address in the config (1 min)
In `astro.config.mjs`, change:
```js
site: "https://example.com",
```
to the address you'll use, for example:
```js
site: "https://kolliupendra.vercel.app",
```
(If the name is taken on Vercel, use whatever address Vercel gives you in step 4, then update this line and push again.)

## Step 3: Put the code on GitHub (10 min)
1. Create a free account at https://github.com if you don't have one.
2. Create a **new private repository**, e.g. `portfolio`. Don't add a README (the project already has one).
3. In PowerShell:
```powershell
cd "C:\personal projects\kickku\portfolio\app"
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```
4. **Check before pushing:** `.env` must **not** be in the commit. It's already in `.gitignore`. Run `git status` and make sure `.env` isn't listed.

## Step 4: Deploy on Vercel (10 min)
1. Go to https://vercel.com, then sign up with your GitHub account. Choose the **Hobby (free)** plan. No card needed.
2. Click **Add New, then Project**, and import the `portfolio` repo.
3. Vercel detects **Astro** automatically. Leave the build settings as they are (`npm run build`).
   - If your repo root is higher than the `app` folder, set **Root Directory** to the folder that has `package.json`.
4. Open **Environment Variables** and add:
   - `GEMINI_API_KEY` = your key from https://aistudio.google.com/apikey
5. Click **Deploy**. In 1–2 minutes you get a live link like `https://portfolio-xxxx.vercel.app`.
6. Optional, a nicer free address: go to Project, then **Settings**, then **Domains**, then edit and set `kolliupendra.vercel.app` (if available).
7. Optional, faster chat in India: go to Project, then **Settings**, then **Functions**, then **Function Region**, and pick **Mumbai (bom1)**.

## Step 5: Test the live site (5 min)
- Open the link on your laptop and phone.
- Ask the chatbot "What projects did he do?" and check that it opens Projects and lists all four.
- Download the resume.
- Share the link with one friend to confirm it opens for them.

## Step 6 (optional): Free developer domain `upendra.is-a.dev`
1. Go to https://github.com/is-a-dev/register and follow the README.
2. Add a file `domains/upendra.json` pointing to Vercel (they document the exact JSON), and open a pull request.
3. After it's approved (usually a few days), add `upendra.is-a.dev` in Vercel, under **Settings, then Domains**.
4. Update `site` in `astro.config.mjs` to the new address and push.

## Step 7 (optional): Show up on Google
1. Go to https://search.google.com/search-console, then **Add property**, and enter your site URL.
2. Verify using the HTML tag option (paste the tag into `src/layouts/Base.astro` `<head>`, push, then click Verify).
3. Under **URL Inspection**, enter your homepage and click **Request indexing**. Google usually lists it within days to a couple of weeks.

---

## Updating the site later
Edit the files, for example `src/data/profile.ts` for content, then run:
```powershell
git add .
git commit -m "Update content"
git push
```
Vercel redeploys automatically in about a minute. That's the whole workflow.

## Why there's nothing to maintain
- **No servers:** Vercel runs the site and the chat function, with nothing to update, patch or restart.
- **No bills:** the Gemini key has no billing account, so Google refuses requests over the free limit instead of charging. Vercel Hobby has no card on file.
- **No renewals:** `vercel.app` and `is-a.dev` addresses don't expire.
- **Safe failure:** if Gemini is down or the free quota runs out, the chatbot shows your email and LinkedIn. The rest of the site keeps working, since it's static.
- **Built-in protection:** each visitor can send 15 chat messages every 10 minutes, and each message is capped at 500 characters.

## The only things that might need attention (rare)
| Situation | What to do |
|---|---|
| Google retires the `gemini-3.5-flash-lite` model | In Vercel, go to **Settings, then Environment Variables**, and set `GEMINI_MODEL` to a newer free model, then **Redeploy**. No code change needed |
| Your API key leaks or stops working | Create a new key in AI Studio, update `GEMINI_API_KEY` in Vercel, then redeploy |
| Vercel emails you that a deploy failed | Usually caused by a change you pushed. Run `npm run build` locally to see the error |
| You change your resume | Replace `public/resume.pdf` and update `src/data/profile.ts`, then push |

Dependency updates aren't required. The site keeps working on the versions it was built with.

## Limits to know (all far above what a portfolio needs)
- **Vercel Hobby:** for personal, non-commercial sites, which a portfolio is. It has generous monthly bandwidth and function limits.
- **Gemini free tier:** per-minute and per-day request limits. Check your project's limits in AI Studio. Free-tier prompts may be used by Google to improve its products, which is fine here because the bot only handles public resume content.

## Pre-launch checklist
- [ ] `npm run build` works locally
- [ ] `site` in `astro.config.mjs` set to the real URL
- [ ] `.env` **not** committed (`git status` doesn't show it)
- [ ] `GEMINI_API_KEY` added in Vercel's Environment Variables
- [ ] Chatbot answers on the live site
- [ ] Resume PDF is the latest version
- [ ] Opened on a phone and a laptop
