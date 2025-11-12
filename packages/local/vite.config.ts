import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { existsSync, statSync } from "fs";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "resolve-ui-package-aliases",
      enforce: "pre",
      resolveId(source, importer) {
        if (!source.startsWith("@/")) return null;

        const relativePath = source.replace("@/", "");
        const extensions = ['.ts', '.tsx', '.js', '.jsx'];

        // Check if importer is from UI package
        if (importer && (importer.includes("/ui/src/") || importer.includes("\\ui\\src\\"))) {
          const uiSrcPath = path.resolve(__dirname, "../ui/src");
          const basePath = path.resolve(uiSrcPath, relativePath);

          // Try with extensions
          for (const ext of extensions) {
            const fullPath = `${basePath}${ext}`;
            if (existsSync(fullPath)) {
              return fullPath;
            }
          }

          // Try as directory with index
          if (existsSync(basePath) && statSync(basePath).isDirectory()) {
            for (const ext of extensions) {
              const indexPath = path.join(basePath, `index${ext}`);
              if (existsSync(indexPath)) {
                return indexPath;
              }
            }
          }
        }

        // Check local app src for @/ imports
        if (importer && (importer.includes("/local/src/") || importer.includes("\\local\\src\\"))) {
          const localSrcPath = path.resolve(__dirname, "./src");
          const basePath = path.resolve(localSrcPath, relativePath);

          for (const ext of extensions) {
            const fullPath = `${basePath}${ext}`;
            if (existsSync(fullPath)) {
              return fullPath;
            }
          }
        }

        // Fallback: try UI package first (most common case)
        const uiSrcPath = path.resolve(__dirname, "../ui/src");
        const uiBasePath = path.resolve(uiSrcPath, relativePath);

        for (const ext of extensions) {
          const fullPath = `${uiBasePath}${ext}`;
          if (existsSync(fullPath)) {
            return fullPath;
          }
        }

        // Try as directory with index
        if (existsSync(uiBasePath) && statSync(uiBasePath).isDirectory()) {
          for (const ext of extensions) {
            const indexPath = path.join(uiBasePath, `index${ext}`);
            if (existsSync(indexPath)) {
              return indexPath;
            }
          }
        }

        // If nothing found, return null to let Vite handle it
        return null;
      },
    },
  ],
  resolve: {
    alias: {
      // Use local packages/ui source for hot reload during development
      "@ctesibius/meccs-ui": path.resolve(__dirname, "../ui/src/index.ts"),
      "@ctesibius/meccs-ui/styles": path.resolve(__dirname, "../ui/src/styles/index.css"),
    },
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom"],
  },
  server: {
    host: "::",
    port: 8081,
    watch: {
      // Watch UI package source files for hot reload
      ignored: ["!**/../ui/src/**"],
    },
  },
});

