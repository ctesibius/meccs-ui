import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Preview } from '@/components/preview';
import { CodePreview } from '@/components/code-preview';
import { PreviewWithCode } from '@/components/preview-with-code';
import { SandboxCodePreview } from '@/components/sandbox-preview';
import { AutoPreviewWithCode } from '@/components/auto-preview-with-code';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Preview,
    CodePreview,
    PreviewWithCode,
    SandboxCodePreview,
    AutoPreviewWithCode,
    ...components,
  };
}

