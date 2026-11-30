// Bundles index.html, its stylesheet and scripts into one self-contained file:
// dist/pm-toolbox.html. Useful for sharing the app as a single download.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

let html = readFileSync("index.html", "utf8");
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g,
  (_, href) => `<style>\n${readFileSync(href, "utf8")}</style>`);
html = html.replace(/<script src="([^"]+)"><\/script>/g,
  (_, src) => `<script>\n${readFileSync(src, "utf8").replace(/<\/script/gi, "<\\/script")}</script>`);
// index.html loads the Chinese data and the app through a small loader script; inline those files in order instead.
html = html.replace(/<script>\s*\(function\(\)\{\s*var list=\[\];[\s\S]*?<\/script>/, block => {
  const files = [...block.matchAll(/"(js\/[^"]+\.js)"/g)].map(m => m[1]);
  return files.map(f => "<script>\n" + readFileSync(f, "utf8").replace(/<\/script/gi, "<\/script") + "</script>").join("\n");
});
// The service worker and manifest only make sense when hosted.
html = html.replace(/<link rel="manifest"[^>]*>\n?/, "").replace(/<link rel="icon"[^>]*>\n?/, "");
mkdirSync("dist", { recursive: true });
writeFileSync("dist/pm-toolbox.html", html);
console.log(`dist/pm-toolbox.html written (${(html.length / 1024).toFixed(0)} kB)`);
