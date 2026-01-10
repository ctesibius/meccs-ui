'use client';

import { ReactNode, useState } from 'react';
import { Preview } from './preview';

interface CodePreviewProps {
  code: string;
  children: ReactNode;
  title?: string;
  description?: string;
  language?: string;
}

/**
 * CodePreview component that shows both code and live preview
 * Uses fumadocs code block styling for code display
 */
export function CodePreview({
  code,
  children,
  title,
  description,
  language = 'tsx'
}: CodePreviewProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className="code-preview-wrapper">
      <Preview title={title} description={description}>
        {children}
      </Preview>

      <div className="code-toggle-wrapper">
        <button
          onClick={() => setShowCode(!showCode)}
          className="code-toggle-button"
          type="button"
        >
          {showCode ? 'Hide' : 'Show'} Code
        </button>
      </div>

      {showCode && (
        <div className="code-block-wrapper">
          <pre className="code-block">
            <code>{code}</code>
          </pre>
        </div>
      )}

      <style jsx>{`
        .code-preview-wrapper {
          margin: 2rem 0;
        }

        .code-toggle-wrapper {
          margin-top: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .code-toggle-button {
          font-size: 0.875rem;
          color: hsl(var(--fd-muted-foreground));
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
          border-radius: calc(var(--fd-radius) * 1px);
          transition: background-color 0.2s;
        }

        .code-toggle-button:hover {
          background: hsl(var(--fd-muted));
        }

        .code-block-wrapper {
          margin-top: 0.5rem;
        }

        .code-block {
          background: hsl(var(--fd-muted));
          border: 1px solid hsl(var(--fd-border));
          border-radius: calc(var(--fd-radius) * 1px);
          padding: 1rem;
          overflow-x: auto;
          font-size: 0.875rem;
          line-height: 1.6;
        }

        .code-block code {
          font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace;
          color: hsl(var(--fd-foreground));
        }
      `}</style>
    </div>
  );
}
