import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    emptyOutDir: true,
    outDir: "dist/.vite",
    sourcemap: false,
    minify: false,
    lib: {
      entry: "src/content/index.ts",
      formats: ["iife"],
      name: "BrowserExtGithubVscode"
    },
    rollupOptions: {
      output: {
        entryFileNames: "content/index.js",
        extend: false,
        inlineDynamicImports: true
      }
    }
  },
  test: {
    environment: "jsdom",
    environmentOptions: {
      jsdom: {
        url: "https://github.com/"
      }
    },
    globals: true
  }
});
