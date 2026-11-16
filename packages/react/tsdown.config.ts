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
  },
  // Plain CSS is shipped as-is; only the JS is compiled.
  copy: [
    { from: "src/styles.css", to: "dist" },
    { from: "src/tokens.css", to: "dist" },
  ],
});
