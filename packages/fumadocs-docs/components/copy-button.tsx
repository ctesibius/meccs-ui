'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyButtonProps {
  value: string;
}

export function CopyButton({ value }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="copy-button"
      type="button"
      aria-label="Copy code"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>Copy</span>
        </>
      )}
      <style jsx>{`
        .copy-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.75rem;
          font-size: 0.75rem;
          color: hsl(var(--fd-muted-foreground));
          background: transparent;
          border: 1px solid hsl(var(--fd-border));
          border-radius: calc(var(--fd-radius) * 1px);
          cursor: pointer;
          transition: all 0.2s;
        }

        .copy-button:hover {
          background: hsl(var(--fd-muted));
          color: hsl(var(--fd-foreground));
        }
      `}</style>
    </button>
  );
}