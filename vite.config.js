import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: false, 
    rollupOptions: {
      input: "dist/index.html",
    },
  },
});
