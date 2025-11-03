import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@ctesibius/meccs-ui/styles": path.resolve(__dirname, "node_modules/@ctesibius/meccs-ui/dist/style.css"),
    },
  },
  server: {
    host: "::",
    port: 8080,
  },
});
