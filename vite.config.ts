import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    watch: {
      // Termux/Android hits the OS inotify watcher limit with the default
      // fs watcher, which crashes the dev server (ENOSPC). Polling avoids
      // registering OS-level watchers entirely.
      usePolling: true,
      interval: 300,
    },
  },
});
