import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

/**
 * Inlines the JavaScript bundle and the stylesheet into `index.html`, so the build
 * output is one self-contained file that also works when opened straight from disk.
 */
function singleFile(): Plugin {
  return {
    name: "single-file",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const html = Object.values(bundle).find((file) => file.type === "asset" && file.fileName.endsWith(".html"));
      if (!html || html.type !== "asset") return;
      // Drop the whitespace between tags first, so no stray text nodes end up in the page.
      let source = String(html.source).replace(/>\s+</g, "><").trim();
      for (const [name, file] of Object.entries(bundle)) {
        const fileName = file.fileName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (file.type === "chunk") {
          const tag = new RegExp(`<script\\b[^>]*\\bsrc="[^"]*${fileName}"[^>]*></script>`);
          if (!tag.test(source)) continue;
          const code = file.code.replace(/<\/script/g, "<\\/script");
          source = source.replace(tag, () => `<script type="module">${code}</script>`);
        } else if (file.fileName.endsWith(".css")) {
          const tag = new RegExp(`<link\\b[^>]*\\bhref="[^"]*${fileName}"[^>]*>`);
          if (!tag.test(source)) continue;
          const css = String(file.source).trim().replace(/<\/style/g, "<\\/style");
          source = source.replace(tag, () => `<style>${css}</style>`);
        } else continue;
        delete bundle[name];
      }
      html.source = source;
    },
  };
}

export default defineConfig({
  root: "src",
  base: "./",
  // Class names that say where they come from, in the built page as in development.
  plugins: [vanillaExtractPlugin({ identifiers: "debug" }), singleFile()],
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    target: "es2022",
    modulePreload: false,
    cssCodeSplit: false,
    // The minifier would rewrite colours for older browsers; the stylesheet stays as written.
    cssMinify: false,
  },
  test: {
    root: ".",
    include: ["tests/**/*.test.ts"],
  },
});
