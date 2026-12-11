import { fileURLToPath } from "node:url";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The app is a static, client-rendered site (no server): the build prerenders one HTML shell
// and the router takes over in the browser. On GitHub Pages it is served under /<repository>/,
// which the deploy workflow passes as BASE_PATH.
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [tanstackStart({ srcDirectory: "src", spa: { enabled: true } }), react()],
});
