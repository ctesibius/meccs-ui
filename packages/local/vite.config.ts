import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

const uiSrcPath = path.resolve(__dirname, "../ui/src");
const localSrcPath = path.resolve(__dirname, "./src");

// Helper to resolve file with extensions
function resolveWithExtensions(basePath: string): string | null {
  if (fs.existsSync(basePath)) return basePath;
  const extensions = [".ts", ".tsx", ".js", ".jsx"];
  for (const ext of extensions) {
    const withExt = basePath + ext;
    if (fs.existsSync(withExt)) return withExt;
  }
  return null;
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "resolve-ui-aliases",
      enforce: "pre", // Run before other plugins
      resolveId(id, importer) {
        if (id.startsWith("@/")) {
          const importPath = id.slice(2);
          if (!importer) {
            return null;
          }

          const normalizedImporter = path.normalize(importer);
          const uiSrcNormalized = path.normalize(uiSrcPath);

          // Check if importer is from UI source directory
          if (normalizedImporter.includes(uiSrcNormalized)) {
            const resolved = resolveWithExtensions(path.resolve(uiSrcPath, importPath));
            if (resolved) {
              return resolved;
            }
            // Return the path even if file doesn't exist - let Vite handle the error
            return path.resolve(uiSrcPath, importPath);
          }
        }
        return null;
      },
    },
    {
      name: "transform-ui-imports",
      enforce: "pre",
      transform(code, id) {
        // Only transform files from UI source
        // Handle both regular paths and Vite's @fs/ prefixed paths
        const normalizedId = id.replace(/^\/@fs\//, "");
        if (!normalizedId.includes("ui/src") || !code.includes("@/")) {
          return null;
        }

        const fileDir = path.dirname(normalizedId);
        let modified = false;
        let rewritten = code;

        // Replace import/export statements with @/ imports
        // Use [\s\S] instead of . to match newlines
        const patterns = [
          /(import\s+[\s\S]*?\s+from\s+["'])@\/([^"']+)(["'])/g,
          /(import\s*\(["'])@\/([^"']+)(["']\))/g,
          /(export\s+[\s\S]*?\s+from\s+["'])@\/([^"']+)(["'])/g,
        ];

        for (const pattern of patterns) {
          rewritten = rewritten.replace(pattern, (match, prefix, importPath, suffix) => {
            const targetPath = path.resolve(uiSrcPath, importPath);
            const resolved = resolveWithExtensions(targetPath);
            if (resolved) {
              const relative = path.relative(fileDir, resolved);
              const relativeImport = relative.startsWith(".") ? relative : `./${relative}`;
              const finalImport = relativeImport.replace(/\\/g, "/");
              modified = true;
              return `${prefix}${finalImport}${suffix}`;
            }
            return match; // Keep original if can't resolve
          });
        }

        return modified ? { code: rewritten, map: null } : null;
      },
    },
  ],
  resolve: {
    alias: [
      {
        find: "@ctesibius/meccs-ui",
        replacement: uiSrcPath,
      },
      {
        find: /^@\/(.*)$/,
        replacement: (_, p1) => {
          // This will be overridden by the plugin for UI library files
          return path.resolve(localSrcPath, p1);
        },
      },
    ],
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom"],
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/],
      transformMixedEsModules: true,
    },
  },
  server: {
    host: "::",
    port: 8081,
  },
});

