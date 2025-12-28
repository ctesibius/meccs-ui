import React from 'react';
import { DesignSystemProvider } from '../src/contexts/DesignSystemContext';

/**
 * Storybook decorator that provides the DesignSystemProvider
 * Theme is handled by Storybook's withThemeByClassName addon which toggles
 * the 'dark' class on <html>. The meccs-ui useTheme hook automatically
 * detects this via MutationObserver, so no ThemeProvider needed.
 */
export const withProviders = (Story: React.ComponentType) => {
  return (
      <DesignSystemProvider>
        <div className="min-h-screen bg-background text-foreground p-8">
          <Story />
        </div>
      </DesignSystemProvider>
  );
};

