import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import { fileRoutesPlugin } from "./plugins/autoRoutePaths";

// https://vite.dev/config/
export default defineConfig({
  plugins: [preact(), fileRoutesPlugin()],
});
