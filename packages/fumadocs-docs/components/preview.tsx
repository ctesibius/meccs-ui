'use client';

import { ReactNode } from 'react';

interface PreviewProps {
  children: ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

/**
 * Preview component that displays live component examples
 * Styles from @nqlib/nqui are globally available via globals.css
 * Matches fumadocs-dev pattern - simple wrapper without CSS isolation
 */
export function Preview({ children, title, description, className }: PreviewProps) {
  return (
    <div className={`preview-wrapper ${className || ''}`}>
      {title && (
        <h4 className="text-sm font-semibold mb-2 text-foreground">{title}</h4>
      )}
      {description && (
        <p className="text-xs text-muted-foreground mb-4">{description}</p>
      )}

      <div className="rounded-lg bg-radial-[at_bottom] from-blue-500/20 p-4 border bg-origin-border border-primary/10 prose-no-margin dark:bg-black/20">
        {children}
      </div>

      <style jsx>{`
        .preview-wrapper {
          margin: 1.5rem 0;
        }
      `}</style>
    </div>
  );
}
