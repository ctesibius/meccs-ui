'use client';

import { ReactNode } from 'react';
import { CopyButton } from './copy-button';

interface PreviewWithCodeHighlightedProps {
  code: string;
  highlightedCode: string;
  children: ReactNode;
  title?: string;
  description?: string;
  language?: string;
}

/**
 * Client component that renders highlighted code with card styling
 * Matches fumadocs card style with syntax highlighting and line numbers
 */
export function PreviewWithCodeHighlighted({
  code,
  highlightedCode,
  children,
  title,
  description,
  language,
}: PreviewWithCodeHighlightedProps) {
  return (
    <div className="preview-with-code-wrapper">
      <div className="preview-section">
        {title && <h4 className="text-sm font-semibold mb-2">{title}</h4>}
        {description && (
          <p className="text-xs text-muted-foreground mb-4">{description}</p>
        )}
        <div className="rounded-lg bg-radial-[at_bottom] from-blue-500/20 p-4 border bg-origin-border border-primary/10 prose-no-margin dark:bg-black/20">
          {children}
        </div>
      </div>

      <div className="code-block-container rounded-lg bg-card text-card-foreground shadow-sm">
        <div className="flex items-center justify-between px-6 py-1">
          <div className="text-xs font-medium">
            Code Block
          </div>
          <CopyButton value={code} />
        </div>
        <div
          className="code-block-content"
          dangerouslySetInnerHTML={{ __html: highlightedCode }}
        />
      </div>

      <style jsx>{`
        .preview-with-code-wrapper {
          margin: 2rem 0;
        }

        .preview-section {
          margin-bottom: 0.5rem;
        }

        .code-block-container {
          border-top: 1px solid hsl(var(--border));
          border-left: none;
          border-right: none;
          border-bottom: none;
          width: 100%;
          max-width: 100%;
          overflow: hidden;
        }

        .code-block-content {
          overflow-x: visible;
          overflow-y: visible;
          background: hsl(var(--fd-background));
          padding-left: 0;
          padding-right: 0;
          min-width: 0;
          width: 100%;
          max-width: 100%;
        }

        .code-block-content :global(pre.shiki-code-block) {
          margin: 0;
          padding: 0;
          background: transparent !important;
          font-size: 0.875rem;
          line-height: 1;
          font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas,
            'Liberation Mono', monospace;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          display: block;
          overflow-x: visible !important;
          white-space: pre-wrap;
          word-wrap: break-word;
          word-break: break-all;
        }

        /* Make empty lines minimal height */
        .code-block-content :global(.shiki-code-block [data-empty="true"]) {
          min-height: 1em;
          display: block;
        }

        /* Ensure lines don't have extra spacing */
        .code-block-content :global(.shiki-code-block [data-line]) {
          margin: 0;
          padding: 0;
          line-height: 1;
          white-space: pre-wrap;
          word-wrap: break-word;
          word-break: break-all;
        }

        .code-block-content :global(.shiki-code) {
          font-family: inherit;
          display: block;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          padding: 0;
          white-space: pre-wrap;
          word-wrap: break-word;
          word-break: break-all;
        }

        /* Ensure proper contrast and readability */
        .code-block-content :global(.shiki-code-block) {
          color: hsl(var(--fd-foreground));
        }

        /* Improve dark mode readability - force visibility of all tokens */
        .dark .code-block-content :global(.shiki-code-block) {
          background: hsl(var(--fd-background)) !important;
        }

        /* Dark mode syntax visibility - don't override Shiki's colors, just brighten */
        .dark .code-block-content :global(.shiki-code-block) {
          /* Let Shiki's theme colors show through, just apply brightness filter */
        }

        /* Force all spans to be visible and override inline styles */
        .dark .code-block-content :global(.shiki-code-block span) {
          opacity: 1 !important;
        }

        /* Apply subtle brightness to entire code block to brighten dark tokens */
        .dark .code-block-content :global(.shiki-code-block) {
          filter: brightness(1.2) saturate(1.1);
        }

        /* Make ALL punctuation and brackets white in dark mode - aggressive override */
        .dark .code-block-content :global(.shiki-code-block .token.punctuation),
        .dark .code-block-content :global(.shiki-code-block .token.operator),
        .dark .code-block-content :global(.shiki-code-block .token.bracket) {
          color: #ffffff !important;
          filter: none !important;
        }

        /* Don't apply brightness to all spans - only specific ones */

        /* Specifically target common punctuation RGB ranges */
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(139"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(150"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(160"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(170"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(180"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(128"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(140"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(145"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(200"]),
        .dark .code-block-content :global(.shiki-code-block span[style*="rgb(210"]) {
          color: #ffffff !important;
          filter: none !important;
        }

        /* Line numbers styling - Shiki outputs lines as spans */
        .code-block-content :global(.shiki-code-block) {
          counter-reset: line;
        }

        .code-block-content :global(.shiki-code-block [data-line]) {
          display: block;
          padding-left: 3.5rem;
          position: relative;
          margin: 0;
          padding-top: 0;
          padding-bottom: 0;
          white-space: pre-wrap;
          word-wrap: break-word;
          word-break: break-all;
        }

        .code-block-content :global(.shiki-code-block [data-line]::before) {
          content: counter(line);
          counter-increment: line;
          position: absolute;
          left: 0;
          width: 2.5rem;
          padding-right: 1rem;
          text-align: right;
          color: hsl(var(--fd-muted-foreground));
          opacity: 0.6;
          user-select: none;
          font-variant-numeric: tabular-nums;
        }
      `}</style>
    </div>
  );
}
