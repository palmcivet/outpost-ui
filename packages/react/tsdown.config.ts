import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/demos.ts"],
  format: "esm",
  platform: "neutral",
  target: "es2022",
  dts: true,
  sourcemap: true,
  clean: true,
  // React is provided by the consumer; `dependencies` stay external too, so the
  // published code shares the consumer's copies instead of duplicating them.
  deps: {
    neverBundle: ["react", "react-dom", "react/jsx-runtime"],
    // Inline demo-only community icons as pure ESM so the docs SSR prerenderer
    // never resolves `lucide-react`'s CJS fallback in Nitro `.mjs` chunks.
    alwaysBundle: ["lucide-react"],
  },
  // Plain CSS is shipped as-is from @outpost-ui/theme + local Tailwind source hook.
  copy: [
    { from: "src/styles.css", to: "dist" },
    { from: "../theme/src/tokens.css", to: "dist" },
    { from: "../theme/src/base.css", to: "dist" },
  ],
});
