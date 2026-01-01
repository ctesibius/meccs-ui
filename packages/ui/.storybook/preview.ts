import type { Preview } from '@storybook/react-vite';
import { withThemeByClassName } from '@storybook/addon-themes';
import { withProviders } from './decorators';
import { withColorTheme } from './color-theme-decorator';
import '../src/styles/index.css';

const preview: Preview = {
  globalTypes: {
    colorTheme: {
      description: 'Color theme for components',
      defaultValue: 'blue',
      toolbar: {
        title: 'Color Theme',
        icon: 'paintbrush',
        items: [
          { value: 'blue', title: 'Blue Theme', icon: 'circle', left: '🔵' },
          { value: 'green', title: 'Green Theme', icon: 'circle', left: '🟢' },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
    layout: 'centered',
    backgrounds: {
      disable: true,
    },
    themes: {
      default: 'light',
      list: [
        { name: 'light', class: '', color: '#ffffff' },
        { name: 'dark', class: 'dark', color: '#000000' },
      ],
      target: 'html',
    },
    docs: {
      source: {
        transform: (code: string, storyContext: any) => {
          // Add import statement at the top of the code
          const componentName = storyContext.component?.name || 'Component';
          const packageName = '@ctesibius/meccs-ui';

          // Extract component name from the code if possible
          const componentMatch = code.match(/<(\w+)/);
          const usedComponent = componentMatch ? componentMatch[1] : componentName;

          // Check if import already exists
          if (code.includes('import')) {
            return code;
          }

          // Add import statement
          return `import { ${usedComponent} } from "${packageName}";\n\n${code}`;
        },
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: '',
        dark: 'dark',
      },
      defaultTheme: 'light',
      parentSelector: 'html',
    }),
    withColorTheme,
    withProviders,
  ],
};

export default preview;
