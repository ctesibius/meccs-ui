import { addons } from '@storybook/manager-api';
import { themes } from '@storybook/theming';

// Set dark theme for Storybook UI (manager)
// This makes the sidebar, toolbar, and all Storybook UI dark
addons.setConfig({
  theme: themes.dark,
});

