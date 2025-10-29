import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as DefaultTokens from '../constants/design-tokens';

interface DesignTokens {
  // OKLCH Color System - Light Mode
  primaryL: number;
  primaryC: number;
  primaryH: number;
  accentL: number;
  accentC: number;
  accentH: number;
  // UI Colors - Light Mode
  backgroundL: number;
  backgroundC: number;
  backgroundH: number;
  cardL: number;
  cardC: number;
  cardH: number;
  borderL: number;
  borderC: number;
  borderH: number;
  // OKLCH Color System - Dark Mode
  darkPrimaryL: number;
  darkPrimaryC: number;
  darkPrimaryH: number;
  darkAccentL: number;
  darkAccentC: number;
  darkAccentH: number;
  // UI Colors - Dark Mode
  darkBackgroundL: number;
  darkBackgroundC: number;
  darkBackgroundH: number;
  darkCardL: number;
  darkCardC: number;
  darkCardH: number;
  darkBorderL: number;
  darkBorderC: number;
  darkBorderH: number;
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
 * Default design tokens sourced from constants
 * This ensures consistency between CSS defaults and configurator defaults
 */
const defaultTokens: DesignTokens = {
  // OKLCH Color System - Light Mode
  primaryL: DefaultTokens.DEFAULT_PRIMARY_L,
  primaryC: DefaultTokens.DEFAULT_PRIMARY_C,
  primaryH: DefaultTokens.DEFAULT_PRIMARY_H,
  accentL: DefaultTokens.DEFAULT_ACCENT_L,
  accentC: DefaultTokens.DEFAULT_ACCENT_C,
  accentH: DefaultTokens.DEFAULT_ACCENT_H,
  // UI Colors - Light Mode
  backgroundL: DefaultTokens.DEFAULT_LIGHT_BG_L,
  backgroundC: DefaultTokens.DEFAULT_LIGHT_BG_C,
  backgroundH: DefaultTokens.DEFAULT_LIGHT_BG_H,
  cardL: DefaultTokens.DEFAULT_LIGHT_CARD_L,
  cardC: DefaultTokens.DEFAULT_LIGHT_CARD_C,
  cardH: DefaultTokens.DEFAULT_LIGHT_CARD_H,
  borderL: DefaultTokens.DEFAULT_LIGHT_BORDER_L,
  borderC: DefaultTokens.DEFAULT_LIGHT_BORDER_C,
  borderH: DefaultTokens.DEFAULT_LIGHT_BORDER_H,
  // OKLCH Color System - Dark Mode
  darkPrimaryL: DefaultTokens.DEFAULT_DARK_PRIMARY_L,
  darkPrimaryC: DefaultTokens.DEFAULT_DARK_PRIMARY_C,
  darkPrimaryH: DefaultTokens.DEFAULT_DARK_PRIMARY_H,
  darkAccentL: DefaultTokens.DEFAULT_DARK_ACCENT_L,
  darkAccentC: DefaultTokens.DEFAULT_DARK_ACCENT_C,
  darkAccentH: DefaultTokens.DEFAULT_DARK_ACCENT_H,
  // UI Colors - Dark Mode
  darkBackgroundL: DefaultTokens.DEFAULT_DARK_BG_L,
  darkBackgroundC: DefaultTokens.DEFAULT_DARK_BG_C,
  darkBackgroundH: DefaultTokens.DEFAULT_DARK_BG_H,
  darkCardL: DefaultTokens.DEFAULT_DARK_CARD_L,
  darkCardC: DefaultTokens.DEFAULT_DARK_CARD_C,
  darkCardH: DefaultTokens.DEFAULT_DARK_CARD_H,
  darkBorderL: DefaultTokens.DEFAULT_DARK_BORDER_L,
  darkBorderC: DefaultTokens.DEFAULT_DARK_BORDER_C,
  darkBorderH: DefaultTokens.DEFAULT_DARK_BORDER_H,
};

const DesignSystemContext = createContext<DesignSystemContextType | undefined>(undefined);

export function DesignSystemProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<DesignTokens>(defaultTokens);

  useEffect(() => {
    const root = document.documentElement;

    // Listen for theme changes
    const observer = new MutationObserver(() => {
      const isDark = root.classList.contains('dark');

      // Update primary colors based on theme
      const primaryL = isDark ? tokens.darkPrimaryL : tokens.primaryL;
      const primaryC = isDark ? tokens.darkPrimaryC : tokens.primaryC;
      const primaryH = isDark ? tokens.darkPrimaryH : tokens.primaryH;
      root.style.setProperty('--primary', `oklch(${primaryL} ${primaryC} ${primaryH})`);
      root.style.setProperty('--primary-hover', `oklch(${Math.max(primaryL - 0.1, 0)} ${primaryC} ${primaryH})`);
      root.style.setProperty('--brand-primary', `oklch(${primaryL} ${primaryC} ${primaryH})`);
      root.style.setProperty('--ring', `oklch(${primaryL} ${primaryC} ${primaryH})`);

      // Update accent colors based on theme
      const accentL = isDark ? tokens.darkAccentL : tokens.accentL;
      const accentC = isDark ? tokens.darkAccentC : tokens.accentC;
      const accentH = isDark ? tokens.darkAccentH : tokens.accentH;
      root.style.setProperty('--accent', `oklch(${accentL} ${accentC} ${accentH})`);
      root.style.setProperty('--accent-hover', `oklch(${Math.max(accentL - 0.1, 0)} ${accentC} ${accentH})`);
      root.style.setProperty('--brand-accent', `oklch(${accentL} ${accentC} ${accentH})`);

      // Update UI colors based on theme
      const bgL = isDark ? tokens.darkBackgroundL : tokens.backgroundL;
      const bgC = isDark ? tokens.darkBackgroundC : tokens.backgroundC;
      const bgH = isDark ? tokens.darkBackgroundH : tokens.backgroundH;
      root.style.setProperty('--background', `oklch(${bgL} ${bgC} ${bgH})`);

      const cardL = isDark ? tokens.darkCardL : tokens.cardL;
      const cardC = isDark ? tokens.darkCardC : tokens.cardC;
      const cardH = isDark ? tokens.darkCardH : tokens.cardH;
      root.style.setProperty('--card', `oklch(${cardL} ${cardC} ${cardH})`);

      const borderL = isDark ? tokens.darkBorderL : tokens.borderL;
      const borderC = isDark ? tokens.darkBorderC : tokens.borderC;
      const borderH = isDark ? tokens.darkBorderH : tokens.borderH;
      root.style.setProperty('--border', `oklch(${borderL} ${borderC} ${borderH})`);
      root.style.setProperty('--input', `oklch(${borderL} ${borderC} ${borderH})`);
    });

    observer.observe(root, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, [tokens]);

  useEffect(() => {
    const root = document.documentElement;

    // Determine current theme
    const isDark = document.documentElement.classList.contains('dark');

    // Update primary colors (OKLCH) - theme-aware
    const primaryL = isDark ? tokens.darkPrimaryL : tokens.primaryL;
    const primaryC = isDark ? tokens.darkPrimaryC : tokens.primaryC;
    const primaryH = isDark ? tokens.darkPrimaryH : tokens.primaryH;

    root.style.setProperty('--primary', `oklch(${primaryL} ${primaryC} ${primaryH})`);
    // Hover: darker in light mode (-0.04), lighter in dark mode (+0.06)
    const primaryHoverL = isDark ? Math.min(primaryL + 0.06, 1) : Math.max(primaryL - 0.04, 0);
    root.style.setProperty('--primary-hover', `oklch(${primaryHoverL} ${primaryC} ${primaryH})`);
    root.style.setProperty('--brand-primary', `oklch(${primaryL} ${primaryC} ${primaryH})`);
    root.style.setProperty('--ring', `oklch(${primaryL} ${primaryC} ${primaryH})`);

    // Update accent colors (OKLCH) - theme-aware
    const accentL = isDark ? tokens.darkAccentL : tokens.accentL;
    const accentC = isDark ? tokens.darkAccentC : tokens.accentC;
    const accentH = isDark ? tokens.darkAccentH : tokens.accentH;

    root.style.setProperty('--accent', `oklch(${accentL} ${accentC} ${accentH})`);
    // Hover: darker in light mode (-0.04), lighter in dark mode (+0.06)
    const accentHoverL = isDark ? Math.min(accentL + 0.06, 1) : Math.max(accentL - 0.04, 0);
    root.style.setProperty('--accent-hover', `oklch(${accentHoverL} ${accentC} ${accentH})`);
    root.style.setProperty('--brand-accent', `oklch(${accentL} ${accentC} ${accentH})`);

    // Update UI colors based on theme
    const bgL = isDark ? tokens.darkBackgroundL : tokens.backgroundL;
    const bgC = isDark ? tokens.darkBackgroundC : tokens.backgroundC;
    const bgH = isDark ? tokens.darkBackgroundH : tokens.backgroundH;
    root.style.setProperty('--background', `oklch(${bgL} ${bgC} ${bgH})`);

    const cardL = isDark ? tokens.darkCardL : tokens.cardL;
    const cardC = isDark ? tokens.darkCardC : tokens.cardC;
    const cardH = isDark ? tokens.darkCardH : tokens.cardH;
    root.style.setProperty('--card', `oklch(${cardL} ${cardC} ${cardH})`);

    const borderL = isDark ? tokens.darkBorderL : tokens.borderL;
    const borderC = isDark ? tokens.darkBorderC : tokens.borderC;
    const borderH = isDark ? tokens.darkBorderH : tokens.borderH;
    root.style.setProperty('--border', `oklch(${borderL} ${borderC} ${borderH})`);
    root.style.setProperty('--input', `oklch(${borderL} ${borderC} ${borderH})`);

    // Calculate muted from card (light: fixed at 0.96, dark: cardL + 0.05 capped at 0.35)
    const mutedL = isDark ? Math.min(cardL + 0.05, 0.35) : 0.96;
    root.style.setProperty('--muted', `oklch(${mutedL} 0 0)`);

    // Calculate muted-foreground (light: 0.45, dark: 0.64)
    const mutedForegroundL = isDark ? 0.64 : 0.45;
    root.style.setProperty('--muted-foreground', `oklch(${mutedForegroundL} 0 0)`);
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

  // Recalculate derived colors (card, border) from background colors
  const recalculateDerivedColors = () => {
    setTokens(prev => {
      // Card colors are slightly different from backgrounds
      const lightCardL = Math.max(prev.backgroundL - 0.02, 0);
      const lightCardC = Math.max(prev.backgroundC - 0.01, 0);
      const darkCardL = Math.min(prev.darkBackgroundL + 0.02, 1);
      const darkCardC = Math.min(prev.darkBackgroundC + 0.01, 0.1);

      // Border colors are darker/lighter than cards for contrast
      const lightBorderL = Math.max(lightCardL - 0.1, 0);
      const darkBorderL = Math.min(darkCardL + 0.1, 1);

      return {
        ...prev,
        // Card uses background hue
        cardL: lightCardL,
        cardC: lightCardC,
        cardH: prev.backgroundH,
        darkCardL,
        darkCardC,
        darkCardH: prev.darkBackgroundH,
        // Border uses card hue with stronger contrast
        borderL: lightBorderL,
        borderC: lightCardC,
        borderH: prev.backgroundH,
        darkBorderL,
        darkBorderC: darkCardC,
        darkBorderH: prev.darkBackgroundH,
      };
    });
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
