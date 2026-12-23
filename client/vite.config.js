
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
        secure: false
      }
    }
  },

  build: {
    target: "es2022",
    minify: "esbuild",
    sourcemap: false,

    chunkSizeWarningLimit: 600,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("recharts") ||
              id.includes("d3-")
            ) {
              return "charts";
            }

            if (
              id.includes("firebase")
            ) {
              return "firebase";
            }

            if (
              id.includes("motion")
            ) {
              return "motion";
            }

            if (
              id.includes("react-icons")
            ) {
              return "icons";
            }

            if (
              id.includes("react-dom") ||
              id.includes("react-router") ||
              id.includes("@reduxjs") ||
              id.includes("react-redux") ||
              id.includes("axios")
            ) {
              return "vendor";
            }
          }
        }
      }
    }
  }
});
