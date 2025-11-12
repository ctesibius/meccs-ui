import React from 'react';
import { ThemeProvider } from 'next-themes';
import { DesignSystemProvider } from '../src/contexts/DesignSystemContext';

export const withThemeProvider = (Story: React.ComponentType) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <Story />
    </ThemeProvider>
  );
};

export const withDesignSystem = (Story: React.ComponentType) => {
  return (
    <DesignSystemProvider>
      <Story />
    </DesignSystemProvider>
  );
};

export const withProviders = (Story: React.ComponentType) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <DesignSystemProvider>
        <div className="min-h-screen bg-background text-foreground p-8">
          <Story />
        </div>
      </DesignSystemProvider>
    </ThemeProvider>
  );
};

