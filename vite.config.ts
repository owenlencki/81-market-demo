import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { createSiteConfig } from "./src/site.ts";

const site = createSiteConfig(process.env, "http://localhost:4174");

export default defineConfig({
  base: site.base,
  define: {
    __SITE_BASE__: JSON.stringify(site.base),
    __SITE_ORIGIN__: JSON.stringify(site.origin),
    __SITE_URL__: JSON.stringify(site.url),
  },
  plugins: [react(), tailwindcss()],
  build: {
    cssCodeSplit: true,
  },
});
