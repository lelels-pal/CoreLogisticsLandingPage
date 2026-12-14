import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const landingDir = path.resolve(__dirname, "..");
const distIndexPath = path.join(landingDir, "dist", "index.html");

async function prerender() {
  if (!fs.existsSync(distIndexPath)) {
    throw new Error(`Missing built HTML at ${distIndexPath}`);
  }

  const vite = await createServer({
    root: landingDir,
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
  });

  try {
    const { App } = await vite.ssrLoadModule("/src/App.tsx");
    const appHtml = renderToString(React.createElement(App));

    if (!appHtml.includes("<h1") || !appHtml.includes('id="faq"')) {
      throw new Error("Prerendered HTML is missing expected semantic landmarks (<h1 or id=\"faq\").");
    }

    const template = fs.readFileSync(distIndexPath, "utf8");
    const rootMarker = '<div id="root"></div>';
    if (!template.includes(rootMarker)) {
      throw new Error(`Could not find ${rootMarker} placeholder in dist/index.html.`);
    }

    const rendered = template.replace(rootMarker, `<div id="root">${appHtml}</div>`);
    fs.writeFileSync(distIndexPath, rendered, "utf8");
    console.log(`Prerendered CoreLogistics landing HTML (${appHtml.length} chars) into ${distIndexPath}`);
  } finally {
    await vite.close();
  }
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
