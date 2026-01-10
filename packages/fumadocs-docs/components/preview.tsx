'use client';

import { ReactNode } from 'react';
import '@/nqui.css';

interface PreviewProps {
  children: ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

/**
 * Preview component that displays live component examples
 * Uses nqui.css for nqui component styling in previews
 * This ensures showcase components display accurately with their own library styles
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
