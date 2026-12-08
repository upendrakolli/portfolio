import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

// https://astro.build/config
// Pages are static; only src/pages/api/chat.ts runs on demand (prerender = false),
// as a Vercel serverless function.
export default defineConfig({
  // Set this to your live URL once deployed, e.g. "https://kolliupendra.dev"
  site: "https://example.com",
  adapter: vercel(),
});
