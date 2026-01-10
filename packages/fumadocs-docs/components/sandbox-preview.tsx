'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  SandboxProvider,
  SandboxPreview,
  SandboxTabs,
  SandboxTabsList,
  SandboxTabsTrigger,
  SandboxTabsContent,
  SandboxCodeEditor,
} from '@nqlib/nqui';

interface SandboxCodePreviewProps {
  code: string;
  title?: string;
  description?: string;
  files?: Record<string, string>;
  template?: 'react' | 'react-ts' | 'vanilla' | 'vanilla-ts' | 'vue' | 'vue3';
}

/**
 * SandboxCodePreview component using @nqlib/nqui's Sandbox system
 * This provides complete CSS isolation via iframe, perfect for showcasing components
 * 
 * Usage in MDX:
 * <SandboxCodePreview
 *   title="Button Example"
 *   code={`import { Button } from '@nqlib/nqui';
 * 
 * export default function App() {
 *   return <Button>Click me</Button>;
 * }`}
 * />
 */
export function SandboxCodePreview({
  code,
  title,
  description,
  files,
  template = 'react-ts',
}: SandboxCodePreviewProps) {
  // Fix hydration mismatch by detecting theme on client only
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    setMounted(true);
    // Detect theme from system preference or document
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setTheme(mediaQuery.matches ? 'dark' : 'light');
    
    const handleChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Wrap code in a complete React component if it's just JSX
  // Note: nqui.css is imported globally in globals.css, but sandbox may need explicit import
  // if running in an isolated environment
  const wrappedCode = useMemo(() => {
    const hasExport = code.includes('export default') || code.includes('export default function');
    const hasStylesImport = code.includes("@nqlib/nqui/styles") || code.includes("'@nqlib/nqui/styles'");
    
    if (hasExport) {
      // If code already has export, just ensure styles are imported (for isolated sandbox)
      if (!hasStylesImport && code.includes('@nqlib/nqui')) {
        // Add styles import after the first import statement
        const importMatch = code.match(/^import\s+.*from\s+['"]@nqlib\/nqui['"];?/m);
        if (importMatch) {
          return code.replace(importMatch[0], `${importMatch[0]}\nimport '@nqlib/nqui/styles';`);
        }
        // If no @nqlib/nqui import found, add both
        return `import '@nqlib/nqui/styles';\n${code}`;
      }
      return code;
    }
    
    // Wrap simple JSX in a component with styles import (for isolated sandbox)
    return `import { Button } from '@nqlib/nqui';
import '@nqlib/nqui/styles';

export default function App() {
  return (
    <div style={{ padding: '1rem' }}>
      ${code.trim()}
    </div>
  );
}`;
  }, [code]);

  // Default files for React component showcase - memoized to prevent recreation
  const defaultFiles = useMemo(() => files || {
    '/App.tsx': wrappedCode,
    '/index.tsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
    '/index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Preview</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,
    '/package.json': JSON.stringify({
      dependencies: {
        react: '^18.2.0',
        'react-dom': '^18.2.0',
        '@nqlib/nqui': 'latest',
      },
    }, null, 2),
  }, [files]);

  // Don't render Sandpack until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="sandbox-preview-wrapper" style={{ margin: '2rem 0' }}>
        {title && (
          <h4 className="text-sm font-semibold mb-2 text-foreground">{title}</h4>
        )}
        {description && (
          <p className="text-xs text-muted-foreground mb-4">{description}</p>
        )}
        <div style={{ 
          height: '400px', 
          border: '1px solid hsl(var(--fd-border))', 
          borderRadius: 'calc(var(--fd-radius) * 1px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'hsl(var(--fd-muted))'
        }}>
          <p className="text-sm text-muted-foreground">Loading preview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sandbox-preview-wrapper" style={{ margin: '2rem 0' }}>
      {title && (
        <h4 className="text-sm font-semibold mb-2 text-foreground">{title}</h4>
      )}
      {description && (
        <p className="text-xs text-muted-foreground mb-4">{description}</p>
      )}

      <SandboxProvider
        template={template}
        files={defaultFiles}
        theme={theme}
        options={{
          showNavigator: false,
          showTabs: true,
          editorHeight: 400,
          editorWidthPercentage: 50,
        }}
      >
        <SandboxTabs defaultValue="preview">
          <SandboxTabsList>
            <SandboxTabsTrigger value="preview">Preview</SandboxTabsTrigger>
            <SandboxTabsTrigger value="code">Code</SandboxTabsTrigger>
          </SandboxTabsList>
          <SandboxTabsContent value="preview">
            <SandboxPreview
              showOpenInCodeSandbox={false}
              style={{
                height: '400px',
                border: '1px solid hsl(var(--fd-border))',
                borderRadius: 'calc(var(--fd-radius) * 1px)',
              }}
            />
          </SandboxTabsContent>
          <SandboxTabsContent value="code">
            <SandboxCodeEditor showTabs={false} />
          </SandboxTabsContent>
        </SandboxTabs>
      </SandboxProvider>
    </div>
  );
}
