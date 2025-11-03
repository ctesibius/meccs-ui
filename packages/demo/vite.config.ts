import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { existsSync } from "fs";

// Resolve styles path - check both workspace and node_modules locations
const workspaceStylesPath = path.resolve(__dirname, "../ui/dist/style.css");
const nodeModulesStylesPath = path.resolve(__dirname, "node_modules/@ctesibius/meccs-ui/dist/style.css");
const stylesPath = existsSync(workspaceStylesPath) ? workspaceStylesPath : nodeModulesStylesPath;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@ctesibius/meccs-ui/styles": stylesPath,
    },
    preserveSymlinks: false,
    dedupe: ["@ctesibius/meccs-ui"],
    conditions: ["import", "module", "browser", "default"],
  },
  optimizeDeps: {
    include: ["@ctesibius/meccs-ui"],
    esbuildOptions: {
      resolveExtensions: [".js", ".jsx", ".ts", ".tsx", ".mjs"],
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
    commonjsOptions: {
      exclude: [/@ctesibius\/meccs-ui/],
      transformMixedEsModules: true,
    },
  },
  server: {
    host: "::",
    port: 8080,
  },
});
