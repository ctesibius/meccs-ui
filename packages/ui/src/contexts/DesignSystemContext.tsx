import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as DefaultTokens from '../constants/design-tokens';

/**
 * Design Tokens Interface - Primary & Accent Colors Only
 *
 * All other design aspects (spacing, elevation, motion, shape, borders, typography,
 * background, card, border colors) are controlled in CSS files.
 *
 * Only primary and accent colors can be customized at runtime for theme switching.
 */
interface DesignTokens {
  // OKLCH Color System - Light Mode
  primaryL: number;
  primaryC: number;
  primaryH: number;
  accentL: number;
  accentC: number;
  accentH: number;
  // OKLCH Color System - Dark Mode
  darkPrimaryL: number;
  darkPrimaryC: number;
  darkPrimaryH: number;
  darkAccentL: number;
  darkAccentC: number;
  darkAccentH: number;
}

interface AccentRecommendation {
  hue: number;
  name: string;
  description: string;
  color: string;
  type: 'complementary' | 'triadic' | 'analogous' | 'split-complementary' | 'tetradic';
}

interface DesignSystemContextType {
  tokens: DesignTokens;
  updateToken: (key: keyof DesignTokens, value: number | string) => void;
  generateColorScheme: (baseHue: number) => void;
  randomizeColors: () => void;
  resetDefaults: () => void;
  getAccentRecommendations: () => AccentRecommendation[];
  recalculateDerivedColors: () => void;
}

/**
 * Default design tokens - Primary & Accent Colors Only
 *
 * All other design aspects are controlled in CSS:
 * - Spacing: spacing.css
 * - Elevation: elevation.css
 * - Motion: motion.css
 * - Shape: shape.css
 * - Borders: borders.css
 * - Typography: typography.css
 * - UI Colors (background, card, border): colors-blue.css / colors-green.css
 */
const defaultTokens: DesignTokens = {
  // OKLCH Color System - Light Mode
  primaryL: DefaultTokens.DEFAULT_PRIMARY_L,
  primaryC: DefaultTokens.DEFAULT_PRIMARY_C,
  primaryH: DefaultTokens.DEFAULT_PRIMARY_H,
  accentL: DefaultTokens.DEFAULT_ACCENT_L,
  accentC: DefaultTokens.DEFAULT_ACCENT_C,
  accentH: DefaultTokens.DEFAULT_ACCENT_H,
  // OKLCH Color System - Dark Mode
  darkPrimaryL: DefaultTokens.DEFAULT_DARK_PRIMARY_L,
  darkPrimaryC: DefaultTokens.DEFAULT_DARK_PRIMARY_C,
  darkPrimaryH: DefaultTokens.DEFAULT_DARK_PRIMARY_H,
  darkAccentL: DefaultTokens.DEFAULT_DARK_ACCENT_L,
  darkAccentC: DefaultTokens.DEFAULT_DARK_ACCENT_C,
  darkAccentH: DefaultTokens.DEFAULT_DARK_ACCENT_H,
};

const DesignSystemContext = createContext<DesignSystemContextType | undefined>(undefined);

export function DesignSystemProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<DesignTokens>(defaultTokens);

  // Single effect to update CSS variables - handles both initial mount and theme changes
  // Only updates primary and accent colors; all other design aspects are in CSS
  useEffect(() => {
    const root = document.documentElement;

    // Function to update primary and accent CSS variables based on current theme
    const updateCSSVariables = () => {
      const isDark = root.classList.contains('dark');

      // Update primary colors (OKLCH) - theme-aware
      const primaryL = isDark ? tokens.darkPrimaryL : tokens.primaryL;
      const primaryC = isDark ? tokens.darkPrimaryC : tokens.primaryC;
      const primaryH = isDark ? tokens.darkPrimaryH : tokens.primaryH;

      // Hover: darker in light mode (-0.04), lighter in dark mode (+0.06)
      const primaryHoverL = isDark ? Math.min(primaryL + 0.06, 1) : Math.max(primaryL - 0.04, 0);

      root.style.setProperty('--primary', `oklch(${primaryL} ${primaryC} ${primaryH})`);
      root.style.setProperty('--primary-hover', `oklch(${primaryHoverL} ${primaryC} ${primaryH})`);
      root.style.setProperty('--brand-primary', `oklch(${primaryL} ${primaryC} ${primaryH})`);
      root.style.setProperty('--ring', `oklch(${primaryL} ${primaryC} ${primaryH})`);

      // Update primary color scale (100-600) - generate from base primary
      // This ensures all primary shades match the theme
      const generatePrimaryScale = (baseL: number, baseC: number, baseH: number, isDark: boolean) => {
        if (isDark) {
          return {
            '--primary-100': `oklch(${Math.max(baseL - 0.25, 0.1)} ${baseC * 0.6} ${baseH})`,
            '--primary-200': `oklch(${Math.max(baseL - 0.20, 0.15)} ${baseC * 0.7} ${baseH})`,
            '--primary-300': `oklch(${Math.max(baseL - 0.15, 0.20)} ${baseC * 0.8} ${baseH})`,
            '--primary-400': `oklch(${Math.max(baseL - 0.10, 0.25)} ${baseC * 0.9} ${baseH})`,
            '--primary-500': `oklch(${baseL} ${baseC} ${baseH})`,
            '--primary-600': `oklch(${Math.min(baseL + 0.05, 0.7)} ${baseC * 1.1} ${baseH})`,
          };
        } else {
          return {
            '--primary-100': `oklch(${Math.min(baseL + 0.35, 0.95)} ${baseC * 0.3} ${baseH})`,
            '--primary-200': `oklch(${Math.min(baseL + 0.30, 0.90)} ${baseC * 0.4} ${baseH})`,
            '--primary-300': `oklch(${Math.min(baseL + 0.25, 0.85)} ${baseC * 0.5} ${baseH})`,
            '--primary-400': `oklch(${Math.min(baseL + 0.20, 0.80)} ${baseC * 0.6} ${baseH})`,
            '--primary-500': `oklch(${baseL} ${baseC} ${baseH})`,
            '--primary-600': `oklch(${Math.max(baseL - 0.10, 0.50)} ${baseC * 1.1} ${baseH})`,
          };
        }
      };

      const primaryScale = generatePrimaryScale(primaryL, primaryC, primaryH, isDark);
      Object.entries(primaryScale).forEach(([key, value]) => {
        root.style.setProperty(key, value);
      });

      // Update accent colors (OKLCH) - theme-aware
      const accentL = isDark ? tokens.darkAccentL : tokens.accentL;
      const accentC = isDark ? tokens.darkAccentC : tokens.accentC;
      const accentH = isDark ? tokens.darkAccentH : tokens.accentH;

      // Hover: darker in light mode (-0.04), lighter in dark mode (+0.06)
      const accentHoverL = isDark ? Math.min(accentL + 0.06, 1) : Math.max(accentL - 0.04, 0);

      root.style.setProperty('--accent', `oklch(${accentL} ${accentC} ${accentH})`);
      root.style.setProperty('--accent-hover', `oklch(${accentHoverL} ${accentC} ${accentH})`);
      root.style.setProperty('--brand-accent', `oklch(${accentL} ${accentC} ${accentH})`);
    };

    // Initial update
    updateCSSVariables();

    // Listen for theme changes via MutationObserver
    const observer = new MutationObserver(() => {
      updateCSSVariables();
    });

    observer.observe(root, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, [tokens]);

  const updateToken = (key: keyof DesignTokens, value: number | string) => {
    setTokens(prev => ({ ...prev, [key]: value }));
  };

  const generateColorScheme = (baseHue: number) => {
    // Industry-standard color theory for generating harmonious color schemes
    // Based on color harmony principles from design systems (Material Design, iOS, etc.)

    // Determine color temperature
    const isWarm = (baseHue >= 0 && baseHue <= 60) || (baseHue >= 300 && baseHue <= 360);
    const isCool = baseHue >= 150 && baseHue <= 240;

    let accentHue: number;
    let chromaAdjustment: number;

    if (isWarm) {
      // Warm colors (red, orange, yellow, pink) work best with cool accents
      // Choose a cool blue/cyan/teal for contrast and balance
      accentHue = 200 + Math.random() * 40; // Cool blue-teal range
      chromaAdjustment = 0.1; // Slightly less saturated for better contrast
    } else if (isCool) {
      // Cool colors (blue, cyan, purple) work best with warm accents
      // Choose a warm orange/red/orange-red for contrast and balance
      accentHue = 20 + Math.random() * 40; // Warm orange-red range
      chromaAdjustment = 0.1;
    } else {
      // Neutral/balanced hues work with split-complementary or analogous
      // Try a complementary offset for modern contrast
      const splitComplementary = (baseHue + 150) % 360;
      accentHue = splitComplementary;
      chromaAdjustment = 0.05;
    }

    // Generate theme-appropriate lightness values
    // Light mode: brighter, more vibrant
    const lightPrimaryL = 0.5 + Math.random() * 0.2; // 0.5-0.7 for vibrant
    const lightAccentL = 0.5 + Math.random() * 0.2;

    // Dark mode: darker but still visible
    const darkPrimaryL = 0.4 + Math.random() * 0.15; // 0.4-0.55 for visible but dark-appropriate
    const darkAccentL = 0.4 + Math.random() * 0.15;

    // Generate chroma values (saturation in OKLCH)
    const lightPrimaryC = 0.15 + Math.random() * 0.05; // 0.15-0.2
    const lightAccentC = lightPrimaryC - chromaAdjustment;
    const darkPrimaryC = 0.2 + Math.random() * 0.05; // Dark mode needs more saturation for visibility
    const darkAccentC = darkPrimaryC - chromaAdjustment;

    setTokens(prev => ({
      ...prev,
      // Update primary and accent colors for both modes
      primaryH: baseHue,
      accentH: accentHue,
      primaryC: lightPrimaryC,
      primaryL: lightPrimaryL,
      accentC: Math.max(lightAccentC, 0.1),
      accentL: lightAccentL,
      // Dark mode versions with adjusted values
      darkPrimaryH: baseHue,
      darkAccentH: accentHue,
      darkPrimaryC: darkPrimaryC,
      darkPrimaryL: darkPrimaryL,
      darkAccentC: Math.max(darkAccentC, 0.12),
      darkAccentL: darkAccentL,
    }));
  };


  const randomizeColors = () => {
    // Modern color palettes typically use:
    // - Hues: 200-270 (blues/purples), 150-180 (teals), 300-330 (magentas), 0-30 (reds)
    const modernHueRanges = [
      [200, 270], // Blue to purple
      [150, 190], // Teal to cyan
      [280, 320], // Purple to magenta
      [340, 20],  // Red to orange
    ];

    const range = modernHueRanges[Math.floor(Math.random() * modernHueRanges.length)];
    const baseHue = range[0] + Math.random() * (range[1] - range[0]);

    generateColorScheme(Math.round(baseHue));
  };

  const resetDefaults = () => {
    setTokens(defaultTokens);
  };

  // Generate accent color recommendations based on modern design rules (OKLCH)
  const getAccentRecommendations = (): AccentRecommendation[] => {
    const primaryH = tokens.primaryH;
    const primaryC = tokens.primaryC;
    const primaryL = tokens.primaryL;

    const recommendations: AccentRecommendation[] = [
      // Complementary (opposite on color wheel) - High contrast, modern
      {
        hue: (primaryH + 180) % 360,
        name: 'Complementary',
        description: 'High contrast, modern and bold',
        color: `oklch(${primaryL} ${primaryC} ${(primaryH + 180) % 360})`,
        type: 'complementary'
      },
      // Triadic (120° apart) - Balanced and harmonious
      {
        hue: (primaryH + 120) % 360,
        name: 'Triadic',
        description: 'Balanced and harmonious',
        color: `oklch(${primaryL} ${primaryC} ${(primaryH + 120) % 360})`,
        type: 'triadic'
      },
      // Analogous (30° apart) - Subtle and cohesive
      {
        hue: (primaryH + 30) % 360,
        name: 'Analogous',
        description: 'Subtle and cohesive',
        color: `oklch(${primaryL} ${primaryC} ${(primaryH + 30) % 360})`,
        type: 'analogous'
      },
      // Split Complementary - Modern alternative to complementary
      {
        hue: (primaryH + 150) % 360,
        name: 'Split Complementary',
        description: 'Modern alternative to complementary',
        color: `oklch(${primaryL} ${primaryC} ${(primaryH + 150) % 360})`,
        type: 'split-complementary'
      },
      // Tetradic (90° apart) - Dynamic and vibrant
      {
        hue: (primaryH + 90) % 360,
        name: 'Tetradic',
        description: 'Dynamic and vibrant',
        color: `oklch(${primaryL} ${primaryC} ${(primaryH + 90) % 360})`,
        type: 'tetradic'
      },
      // Cool/Warm contrast based on primary color temperature
      ...(primaryH >= 0 && primaryH <= 60 || primaryH >= 300 && primaryH <= 360 ?
        // If primary is warm, suggest cool accent
        [{
          hue: 200 + Math.random() * 40, // Cool blue range
          name: 'Cool Contrast',
          description: 'Cool accent for warm primary',
          color: `oklch(${primaryL} ${primaryC} ${200 + Math.random() * 40})`,
          type: 'complementary' as const
        }] :
        // If primary is cool, suggest warm accent
        [{
          hue: 20 + Math.random() * 40, // Warm orange-red range
          name: 'Warm Contrast',
          description: 'Warm accent for cool primary',
          color: `oklch(${primaryL} ${primaryC} ${20 + Math.random() * 40})`,
          type: 'complementary' as const
        }]
      )
    ];

    return recommendations;
  };

  // Recalculate derived colors - No longer needed
  // All UI colors (background, card, border) are now controlled in CSS
  const recalculateDerivedColors = () => {
    // This function is kept for API compatibility but does nothing
    // All design aspects are controlled in CSS files
  };

  return (
    <DesignSystemContext.Provider value={{ tokens, updateToken, generateColorScheme, randomizeColors, resetDefaults, getAccentRecommendations, recalculateDerivedColors }}>
      {children}
    </DesignSystemContext.Provider>
  );
}

export function useDesignSystem() {
  const context = useContext(DesignSystemContext);
  if (!context) {
    throw new Error('useDesignSystem must be used within DesignSystemProvider');
  }
  return context;
}
