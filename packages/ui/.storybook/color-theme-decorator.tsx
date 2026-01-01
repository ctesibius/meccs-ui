import React, { useEffect, useState } from 'react';
import type { StoryContext } from '@storybook/types';

/**
 * Color Theme Decorator for Storybook
 *
 * Allows switching between color themes (blue, green, etc.) in Storybook.
 * The theme is controlled via Storybook's global args and toolbar.
 *
 * This decorator dynamically applies CSS variable overrides based on the selected theme.
 * It overrides primary color variables to switch between blue (hue 240) and green (hue 142).
 *
 * Colors are defined in:
 * - packages/ui/src/styles/colors-blue.css (default, hue 240)
 * - packages/ui/src/styles/colors-green.css (hue 142)
 * - packages/ui/src/styles/index.css (imports colors-blue.css by default)
 */

type ColorTheme = 'blue' | 'green';

// Theme color mappings - primary colors only (hue changes)
const THEME_COLORS: Record<ColorTheme, { light: number; dark: number }> = {
  blue: { light: 240, dark: 240 },
  green: { light: 142, dark: 142 },
};

// Generate color scale values for a given hue
const generateColorScale = (hue: number, isDark: boolean) => {
  if (isDark) {
    return {
      '--primary-100': `oklch(0.40 0.15 ${hue})`,
      '--primary-200': `oklch(0.45 0.18 ${hue})`,
      '--primary-300': `oklch(0.50 0.20 ${hue})`,
      '--primary-400': `oklch(0.55 0.22 ${hue})`,
      '--primary-500': `oklch(0.65 0.20 ${hue})`,
      '--primary-600': `oklch(0.70 0.22 ${hue})`,
      '--sidebar-primary': `oklch(0.60 0.25 ${hue})`,
      '--sidebar-ring': `oklch(0.60 0.25 ${hue})`,
      '--semantic-accent': `oklch(0.60 0.25 ${hue})`,
      '--semantic-accent-light': `oklch(0.70 0.20 ${hue})`,
      '--semantic-action': `oklch(0.65 0.25 ${hue})`,
      '--semantic-action-light': `oklch(0.75 0.22 ${hue})`,
    };
  } else {
    return {
      '--primary-100': `oklch(0.95 0.08 ${hue})`,
      '--primary-200': `oklch(0.90 0.10 ${hue})`,
      '--primary-300': `oklch(0.85 0.12 ${hue})`,
      '--primary-400': `oklch(0.80 0.14 ${hue})`,
      '--primary-500': `oklch(0.60 0.25 ${hue})`,
      '--primary-600': `oklch(0.50 0.28 ${hue})`,
      '--sidebar-primary': `oklch(0.75 0.15 ${hue})`,
      '--sidebar-ring': `oklch(0.75 0.15 ${hue})`,
      '--semantic-accent': `oklch(0.75 0.15 ${hue})`,
      '--semantic-accent-light': `oklch(0.90 0.10 ${hue})`,
      '--semantic-action': `oklch(0.70 0.15 ${hue})`,
      '--semantic-action-light': `oklch(0.85 0.12 ${hue})`,
    };
  }
};

const ColorThemeWrapper = ({
  children,
  initialColorTheme
}: {
  children: React.ReactNode;
  initialColorTheme: ColorTheme;
}) => {
  const [colorTheme, setColorTheme] = useState<ColorTheme>(initialColorTheme);

  useEffect(() => {
    // Watch for changes to Storybook globals
    const checkGlobals = () => {
      if (typeof window !== 'undefined' && (window as any).__STORYBOOK_GLOBALS__) {
        const globals = (window as any).__STORYBOOK_GLOBALS__;
        const newTheme = (globals.colorTheme as ColorTheme) || 'blue';
        if (newTheme !== colorTheme) {
          setColorTheme(newTheme);
        }
      }
    };

    // Check immediately
    checkGlobals();

    // Poll for changes (Storybook doesn't always trigger re-renders on global changes)
    const interval = setInterval(checkGlobals, 100);

    return () => clearInterval(interval);
  }, [colorTheme]);

  useEffect(() => {
    const root = document.documentElement;
    const updateColors = () => {
      const isDark = root.classList.contains('dark');
      const hue = THEME_COLORS[colorTheme][isDark ? 'dark' : 'light'];
      const colorValues = generateColorScale(hue, isDark);

      // Apply color values with !important to override CSS
      Object.entries(colorValues).forEach(([key, value]) => {
        root.style.setProperty(key, value, 'important');
      });
    };

    // Initial update
    updateColors();

    // Watch for dark mode changes
    const observer = new MutationObserver(() => {
      updateColors();
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      observer.disconnect();
      // Clean up: remove custom properties (they'll fall back to CSS defaults)
      const isDark = root.classList.contains('dark');
      const hue = THEME_COLORS[colorTheme][isDark ? 'dark' : 'light'];
      const colorValues = generateColorScale(hue, isDark);
      Object.keys(colorValues).forEach((key) => {
        root.style.removeProperty(key);
      });
    };
  }, [colorTheme]);

  return <>{children}</>;
};

export const withColorTheme = (Story: React.ComponentType, context: StoryContext) => {
  const colorTheme = (context.globals.colorTheme as ColorTheme) || 'blue';

  return (
    <ColorThemeWrapper initialColorTheme={colorTheme}>
      <Story />
    </ColorThemeWrapper>
  );
};

