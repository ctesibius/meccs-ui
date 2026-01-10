import { ReactNode } from 'react';
import { highlightCode } from '@/lib/highlight-code';
import { PreviewWithCodeHighlighted } from './preview-with-code-highlighted';

interface PreviewWithCodeProps {
  code: string;
  children: ReactNode;
  title?: string;
  description?: string;
  language?: string;
}

/**
 * PreviewWithCode component that shows preview + code block always visible
 * Now uses PreviewWithCodeHighlighted for consistent styling with Basic usage examples
 */
export async function PreviewWithCode({
  code,
  children,
  title,
  description,
  language = 'tsx',
}: PreviewWithCodeProps) {
  // Clean up code - normalize whitespace
  let cleanedCode = code.trim();
  cleanedCode = cleanedCode.replace(/\n{3,}/g, '\n\n');

  // Highlight the code
  const highlightedCode = await highlightCode(cleanedCode, language);

  return (
    <PreviewWithCodeHighlighted
      code={cleanedCode}
      highlightedCode={highlightedCode}
      title={title}
      description={description}
      language={language}
    >
      {children}
    </PreviewWithCodeHighlighted>
  );
}