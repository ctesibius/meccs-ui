import { ReactNode } from 'react';
import { getExampleSourceCode } from '@/lib/package-source';
import { highlightCode } from '@/lib/highlight-code';
import { PreviewWithCodeHighlighted } from './preview-with-code-highlighted';

interface AutoPreviewWithCodeProps {
  examplePath: string;
  componentName?: string;
  children: ReactNode;
  title?: string;
  description?: string;
  language?: string;
}

/**
 * Automatically extracts code from example files and displays with preview
 * Similar to shadcn/ui's BlockDisplay but for published packages
 */
export async function AutoPreviewWithCode({
  examplePath,
  componentName,
  children,
  title,
  description,
  language = 'tsx',
}: AutoPreviewWithCodeProps) {
  // Get source code from example file
  const rawCode = await getExampleSourceCode(examplePath, componentName);

  if (!rawCode) {
    // Fallback: render preview without code
    return (
      <div className="preview-wrapper">
        {title && <h4 className="text-sm font-semibold mb-2">{title}</h4>}
        {description && (
          <p className="text-xs text-muted-foreground mb-4">{description}</p>
        )}
        {children}
      </div>
    );
  }

  // Clean up imports - replace package imports with @nqlib/nqui
  let code = rawCode.replace(
    /from ['"]@ctesibius\/meccs-ui['"]/g,
    "from '@nqlib/nqui'"
  );

  // Normalize whitespace - remove leading/trailing blank lines
  code = code.trim();

  // Remove excessive blank lines (more than 2 consecutive)
  code = code.replace(/\n{3,}/g, '\n\n');

  // Highlight the code
  const highlightedCode = await highlightCode(code, language);

  return (
    <PreviewWithCodeHighlighted
      code={code}
      highlightedCode={highlightedCode}
      title={title}
      description={description}
      language={language}
    >
      {children}
    </PreviewWithCodeHighlighted>
  );
}
