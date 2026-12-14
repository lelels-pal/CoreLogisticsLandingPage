import fs from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const SITE_URL = (process.env.VITE_SITE_URL?.trim() || "https://corelogistics.stratacore.tech").replace(/\/+$/, "");

function siteUrlPlugin(): Plugin {
  const replaceTokens = (content: string) => content.replaceAll("%SITE_URL%", SITE_URL);

  return {
    name: "corelogistics-site-url",
    transformIndexHtml(html) {
      return replaceTokens(html);
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      for (const fileName of ["robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt"]) {
        const filePath = path.join(distDir, fileName);
        if (fs.existsSync(filePath)) {
          const original = fs.readFileSync(filePath, "utf8");
          fs.writeFileSync(filePath, replaceTokens(original), "utf8");
        }
      }
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: { port: 5185, strictPort: true, host: true },
});
