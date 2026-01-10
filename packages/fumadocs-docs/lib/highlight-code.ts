import { codeToHtml } from 'shiki';

/**
 * Highlights code using Shiki with line numbers
 * Uses better themes for readability in both light and dark modes
 */
export async function highlightCode(
  code: string,
  language: string = 'tsx'
): Promise<string> {
  const html = await codeToHtml(code, {
    lang: language,
    themes: {
      dark: 'github-dark',
      light: 'github-light',
    },
    transformers: [
      {
        pre(node) {
          node.properties['class'] =
            'shiki-code-block overflow-x-auto';
        },
        code(node) {
          node.properties['class'] = 'shiki-code';
        },
        line(node, line) {
          node.properties['data-line'] = String(line);
          // Mark empty lines
          if (node.children.length === 0 ||
              (node.children.length === 1 &&
               node.children[0].type === 'text' &&
               node.children[0].value.trim() === '')) {
            node.properties['data-empty'] = 'true';
          }
        },
        // Ensure all tokens have proper styling
        span(node) {
          // Don't override Shiki's token colors, but ensure they're visible
          if (node.properties.class &&
              typeof node.properties.class === 'string' &&
              node.properties.class.includes('token')) {
            // Keep Shiki's token classes for proper highlighting
          }
        },
      },
    ],
  });

  return html;
}
