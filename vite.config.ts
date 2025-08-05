import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "./", // ✅ Necessary for correct path resolution in Vercel
  server: {
    host: "0.0.0.0", // ✅ safer for local and vercel preview
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",       // ✅ default is "dist" – Vercel uses this to deploy
    emptyOutDir: true,    // ✅ cleans old build files
    rollupOptions: {
      input: path.resolve(__dirname, "index.html"), // ✅ entry point
    },
  },
}));

