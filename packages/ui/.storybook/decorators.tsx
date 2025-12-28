import React from 'react';
import { DesignSystemProvider } from '../src/contexts/DesignSystemContext';
import { ThemeProvider } from '../src/contexts/ThemeContext';

/**
 * Storybook decorator that provides both ThemeProvider and DesignSystemProvider.
 * ThemeProvider is required for components that use useTheme() hook (e.g., ThemeToggle).
 * Storybook's withThemeByClassName addon toggles the 'dark' class on <html>,
 * which ThemeProvider detects and syncs with.
 */
export const withProviders = (Story: React.ComponentType) => {
  return (
    <ThemeProvider defaultTheme="system" enableSystem storageKey="storybook-theme">
      <DesignSystemProvider>
        <div className="min-h-screen bg-background text-foreground p-8" style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
          <Story />
        </div>
      </DesignSystemProvider>
    </ThemeProvider>
  );
};

