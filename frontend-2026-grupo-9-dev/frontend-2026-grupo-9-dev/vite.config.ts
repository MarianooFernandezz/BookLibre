/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
            tailwindcss(),
          ],
  server: {
    watch: {
      usePolling: process.env.VITE_USE_POLLING === "true",
    },
    host: true, 
  },
  resolve: {
    alias: {
      "@Components": path.resolve(__dirname, "src/Components"),
      "@Domain": path.resolve(__dirname, "src/Domain"),
      "@Pages": path.resolve(__dirname, "src/Pages"),
      "@Styles": path.resolve(__dirname, "src/Styles"),
      "@Assets": path.resolve(__dirname, "src/Assets"),
      "@Service": path.resolve(__dirname, "src/Service"),
      "@Utils": path.resolve(__dirname, "src/Utils"),
      "@Hooks": path.resolve(__dirname, "src/Hooks"),
      "@Context": path.resolve(__dirname, "src/Context"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
    // Playwright vive en ./tests y NO debe correr con vitest
    exclude: ["node_modules", "dist", "tests/**", "**/*.spec.ts"],
  },
});
