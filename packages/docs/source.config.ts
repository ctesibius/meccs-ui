import { defineDocs, defineConfig } from 'fumadocs-mdx/config';
import { z } from 'zod';
import { frontmatterSchema, metaSchema } from 'fumadocs-mdx/config';
// import jsonSchema from 'fumadocs-mdx/plugins/json-schema'; // Disabled due to zod v4 conflict
import lastModified from 'fumadocs-mdx/plugins/last-modified';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: frontmatterSchema.extend({
      preview: z.string().optional(),
      index: z.boolean().default(false),
    }),
  },
  meta: {
    schema: metaSchema.extend({
      description: z.string().optional(),
    }),
  },
});

export default defineConfig({
  plugins: [
    // jsonSchema plugin disabled due to zod v4 conflict
    // jsonSchema({
    //   insert: true,
    // }),
    lastModified(),
  ],
  mdxOptions: async () => {
    const { rehypeCodeDefaultOptions } =
      await import('fumadocs-core/mdx-plugins/rehype-code');
    const { remarkStructureDefaultOptions } =
      await import('fumadocs-core/mdx-plugins/remark-structure');
    const { remarkSteps } =
      await import('fumadocs-core/mdx-plugins/remark-steps');

    return {
      remarkStructureOptions: {
        types: [...remarkStructureDefaultOptions.types, 'code'],
      },
      rehypeCodeOptions: {
        langs: ['ts', 'js', 'html', 'tsx', 'mdx'],
        inline: 'tailing-curly-colon',
        themes: {
          light: 'github-light',
          dark: 'github-dark',
        },
        transformers: rehypeCodeDefaultOptions.transformers ?? [],
      },
      remarkCodeTabOptions: {
        parseMdx: true,
      },
      remarkPlugins: [remarkSteps],
    };
  },
});

