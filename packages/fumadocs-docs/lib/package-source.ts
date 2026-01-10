import fs from 'node:fs/promises';
import path from 'node:path';
import { Project, ScriptKind } from 'ts-morph';

/**
 * Reads source code from example component files
 * Works with both local source (monorepo) and published packages
 */
export async function getExampleSourceCode(
  examplePath: string,
  componentName?: string
): Promise<string | null> {
  try {
    // Resolve the path - handle @/ alias
    let resolvedPath = examplePath.replace('@/', '');

    // Add .tsx extension if not present
    if (!resolvedPath.endsWith('.tsx') && !resolvedPath.endsWith('.ts')) {
      resolvedPath = `${resolvedPath}.tsx`;
    }

    const localPath = path.join(process.cwd(), resolvedPath);

    let filePath: string;
    try {
      await fs.access(localPath);
      filePath = localPath;
    } catch {
      // If local doesn't exist, try node_modules
      // For published packages, examples might be in node_modules
      const nodeModulesPath = path.join(
        process.cwd(),
        'node_modules',
        '@nqlib/nqui',
        resolvedPath.replace('components/examples/', '')
      );
      try {
        await fs.access(nodeModulesPath);
        filePath = nodeModulesPath;
      } catch {
        return null;
      }
    }

    const raw = await fs.readFile(filePath, 'utf-8');

    // If componentName is provided, extract just that component
    if (componentName) {
      return extractComponentCode(raw, componentName);
    }

    return raw;
  } catch (error) {
    console.error(`Failed to read source from ${examplePath}:`, error);
    return null;
  }
}

/**
 * Extracts a specific component's code from a file
 * Uses balanced brace matching for accurate extraction
 * Only includes imports that are actually used by the component
 */
function extractComponentCode(
  fileContent: string,
  componentName: string
): string {
  // Try to find: export function ComponentName() { ... }
  const functionPattern = new RegExp(
    `export\\s+function\\s+${componentName}\\s*\\([^)]*\\)\\s*\\{`,
    'm'
  );

  const functionMatch = fileContent.match(functionPattern);
  if (functionMatch && functionMatch.index !== undefined) {
    // Find the matching closing brace
    const startIndex = functionMatch.index! + functionMatch[0].indexOf('{');
    let braceCount = 0;
    let endIndex = startIndex;

    for (let i = startIndex; i < fileContent.length; i++) {
      if (fileContent[i] === '{') braceCount++;
      if (fileContent[i] === '}') {
        braceCount--;
        if (braceCount === 0) {
          endIndex = i + 1;
          break;
        }
      }
    }

    const functionBody = fileContent.substring(functionMatch.index!, endIndex);

    // Extract only the imports that are used in this component
    const componentCode = functionBody;
    const usedImports = extractUsedImports(fileContent, componentCode);

    // Clean up the code
    let cleanedCode = componentCode
      .replace(/^['"]use client['"];?\s*/gm, '')
      .trim();

    // Normalize whitespace - remove excessive blank lines
    cleanedCode = cleanedCode.replace(/\n{3,}/g, '\n\n');

    // Combine imports and component
    if (usedImports) {
      return `${usedImports}\n\n${cleanedCode}`;
    }

    return cleanedCode;
  }

  // Try to find: export const ComponentName = () => { ... }
  const constPattern = new RegExp(
    `export\\s+const\\s+${componentName}\\s*=`,
    'm'
  );

  const constMatch = fileContent.match(constPattern);
  if (constMatch && constMatch.index !== undefined) {
    // Find the arrow function
    const startIndex = constMatch.index! + constMatch[0].length;
    let remaining = fileContent.substring(startIndex);

    // Find the arrow
    const arrowIndex = remaining.indexOf('=>');
    if (arrowIndex !== -1) {
      // Find the opening brace after =>
      const braceStart = remaining.indexOf('{', arrowIndex);
      if (braceStart !== -1) {
        // Find matching closing brace
        let braceCount = 0;
        let endIndex = braceStart;

        for (let i = braceStart; i < remaining.length; i++) {
          if (remaining[i] === '{') braceCount++;
          if (remaining[i] === '}') {
            braceCount--;
            if (braceCount === 0) {
              endIndex = i + 1;
              break;
            }
          }
        }

        // Get the full const declaration
        const fullMatch = fileContent.substring(
          constMatch.index!,
          constMatch.index! + constMatch[0].length + endIndex + 1
        );

        // Check if it ends with semicolon
        let constBody = fullMatch;
        if (!constBody.trim().endsWith(';')) {
          constBody += ';';
        }

        // Extract only the imports that are used in this component
        const usedImports = extractUsedImports(fileContent, constBody);

        // Clean up the code
        let cleanedCode = constBody
          .replace(/^['"]use client['"];?\s*/gm, '')
          .trim();

        // Normalize whitespace
        cleanedCode = cleanedCode.replace(/\n{3,}/g, '\n\n');

        if (usedImports) {
          return `${usedImports}\n\n${cleanedCode}`;
        }

        return cleanedCode;
      }
    }
  }

  // Fallback: return full file content
  return fileContent.replace(/^['"]use client['"];?\s*/gm, '');
}

/**
 * Extracts only the imports that are actually used in the component code
 */
function extractUsedImports(
  fileContent: string,
  componentCode: string
): string {
  // Get all import statements
  const importRegex = /import\s+.*?from\s+['"](.*?)['"];?/g;
  const imports: string[] = [];
  let match;

  while ((match = importRegex.exec(fileContent)) !== null) {
    imports.push(match[0]);
  }

  // Filter imports to only those that are used in the component
  const usedImports: string[] = [];

  for (const importStatement of imports) {
    // Extract imported names
    const namedImportMatch = importStatement.match(/import\s+\{([^}]+)\}\s+from/);
    const defaultImportMatch = importStatement.match(/import\s+(\w+)\s+from/);

    if (namedImportMatch) {
      // Check if any of the named imports are used
      const importedNames = namedImportMatch[1]
        .split(',')
        .map((name) => name.trim().split(/\s+as\s+/)[0].trim());

      const isUsed = importedNames.some((name) => {
        // Check if the import is used in the component code
        const usageRegex = new RegExp(`\\b${name}\\b`);
        return usageRegex.test(componentCode);
      });

      if (isUsed) {
        usedImports.push(importStatement);
      }
    } else if (defaultImportMatch) {
      // Check if default import is used
      const defaultName = defaultImportMatch[1].trim();
      const usageRegex = new RegExp(`\\b${defaultName}\\b`);
      if (usageRegex.test(componentCode)) {
        usedImports.push(importStatement);
      }
    }
  }

  return usedImports.join('\n');
}

/**
 * Gets source code from a published package component
 * Reads from node_modules or local source
 */
export async function getPackageComponentSource(
  packageName: string,
  componentPath: string
): Promise<string | null> {
  try {
    // Try local source first (monorepo)
    const localSourcePath = path.join(
      process.cwd(),
      '..',
      'ui',
      'src',
      'components',
      componentPath
    );

    let filePath: string;
    try {
      await fs.access(localSourcePath);
      filePath = localSourcePath;
    } catch {
      // Try node_modules
      const nodeModulesPath = path.join(
        process.cwd(),
        'node_modules',
        packageName,
        'dist',
        componentPath
      );
      try {
        await fs.access(nodeModulesPath);
        filePath = nodeModulesPath;
      } catch {
        return null;
      }
    }

    return await fs.readFile(filePath, 'utf-8');
  } catch (error) {
    console.error(
      `Failed to read component source from ${packageName}/${componentPath}:`,
      error
    );
    return null;
  }
}
