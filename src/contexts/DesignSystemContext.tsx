import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as DefaultTokens from '@meccs-ui/core/constants/design-tokens';

interface DesignTokens {
  // OKLCH Color System
  primaryL: number;
  primaryC: number;
  primaryH: number;
  accentL: number;
  accentC: number;
  accentH: number;
  radius: number;
  fontScale: number;
  shadowIntensity: number;
  spacing: number;
  backgroundStyle: 'solid' | 'gradient' | 'mesh' | 'dots';
  borderStyle: 'solid' | 'dashed' | 'dotted' | 'none';
  // Background colors (OKLCH)
  lightBgL: number;
  lightBgC: number;
  lightBgH: number;
  darkBgL: number;
  darkBgC: number;
  darkBgH: number;
  // Card colors (OKLCH)
  lightCardL: number;
  lightCardC: number;
  lightCardH: number;
  darkCardL: number;
  darkCardC: number;
  darkCardH: number;
  // Border colors (OKLCH)
  lightBorderL: number;
  lightBorderC: number;
  lightBorderH: number;
  darkBorderL: number;
  darkBorderC: number;
  darkBorderH: number;
  // Border thickness
  borderThickness: number;
  // Border glow
  borderGlowIntensity: number;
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
  // OKLCH Color System - Green primary
  primaryL: 0.6,
  primaryC: 0.15,
  primaryH: 142,
  accentL: 0.6,
  accentC: 0.15,
  accentH: 142,
  radius: 0.75,
  fontScale: 1,
  shadowIntensity: 1,
  spacing: 1,
  backgroundStyle: 'solid',
  borderStyle: 'solid',
  // Background colors - Uses constants from design-tokens.ts
  lightBgL: DefaultTokens.DEFAULT_LIGHT_BG_L,
  lightBgC: DefaultTokens.DEFAULT_LIGHT_BG_C,
  lightBgH: DefaultTokens.DEFAULT_LIGHT_BG_H,
  darkBgL: DefaultTokens.DEFAULT_DARK_BG_L,
  darkBgC: DefaultTokens.DEFAULT_DARK_BG_C,
  darkBgH: DefaultTokens.DEFAULT_DARK_BG_H,
  // Card colors - Uses constants from design-tokens.ts
  lightCardL: DefaultTokens.DEFAULT_LIGHT_CARD_L,
  lightCardC: DefaultTokens.DEFAULT_LIGHT_CARD_C,
  lightCardH: DefaultTokens.DEFAULT_LIGHT_CARD_H,
  darkCardL: DefaultTokens.DEFAULT_DARK_CARD_L,
  darkCardC: DefaultTokens.DEFAULT_DARK_CARD_C,
  darkCardH: DefaultTokens.DEFAULT_DARK_CARD_H,
  // Border colors - Uses constants from design-tokens.ts
  lightBorderL: DefaultTokens.DEFAULT_LIGHT_BORDER_L,
  lightBorderC: DefaultTokens.DEFAULT_LIGHT_BORDER_C,
  lightBorderH: DefaultTokens.DEFAULT_LIGHT_BORDER_H,
  darkBorderL: DefaultTokens.DEFAULT_DARK_BORDER_L,
  darkBorderC: DefaultTokens.DEFAULT_DARK_BORDER_C,
  darkBorderH: DefaultTokens.DEFAULT_DARK_BORDER_H,
  // Border thickness
  borderThickness: 1,
  // Border glow
  borderGlowIntensity: 0,
};

const DesignSystemContext = createContext<DesignSystemContextType | undefined>(undefined);

export function DesignSystemProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<DesignTokens>(defaultTokens);

  useEffect(() => {
    const root = document.documentElement;

    // Listen for theme changes
    const observer = new MutationObserver(() => {
      const isDark = root.classList.contains('dark');
      const bgL = isDark ? tokens.darkBgL : tokens.lightBgL;
      const bgC = isDark ? tokens.darkBgC : tokens.lightBgC;
      const bgH = isDark ? tokens.darkBgH : tokens.lightBgH;
      root.style.setProperty('--background', `oklch(${bgL} ${bgC} ${bgH})`);

      // Update card color
      const cardL = isDark ? tokens.darkCardL : tokens.lightCardL;
      const cardC = isDark ? tokens.darkCardC : tokens.lightCardC;
      const cardH = isDark ? tokens.darkCardH : tokens.lightCardH;
      root.style.setProperty('--card', `oklch(${cardL} ${cardC} ${cardH})`);

      // Update border color
      const borderL = isDark ? tokens.darkBorderL : tokens.lightBorderL;
      const borderC = isDark ? tokens.darkBorderC : tokens.lightBorderC;
      const borderH = isDark ? tokens.darkBorderH : tokens.lightBorderH;
      root.style.setProperty('--border', `oklch(${borderL} ${borderC} ${borderH})`);
    });

    observer.observe(root, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, [tokens]);

  useEffect(() => {
    const root = document.documentElement;

    // Check if dark mode
    const isDark = document.documentElement.classList.contains('dark');

    // Update primary colors (OKLCH)
    const primaryL = isDark ? tokens.darkPrimaryL || tokens.primaryL : tokens.primaryL;
    const primaryC = isDark ? tokens.darkPrimaryC || tokens.primaryC : tokens.primaryC;
    const primaryH = isDark ? tokens.darkPrimaryH || tokens.primaryH : tokens.primaryH;

    root.style.setProperty('--primary', `oklch(${primaryL} ${primaryC} ${primaryH})`);
    // Hover: darker in light mode (-0.04), lighter in dark mode (+0.06)
    const primaryHoverL = isDark ? Math.min(primaryL + 0.06, 1) : Math.max(primaryL - 0.04, 0);
    root.style.setProperty('--primary-hover', `oklch(${primaryHoverL} ${primaryC} ${primaryH})`);
    root.style.setProperty('--brand-primary', `oklch(${primaryL} ${primaryC} ${primaryH})`);
    root.style.setProperty('--ring', `oklch(${primaryL} ${primaryC} ${primaryH})`);

    // Update accent colors (OKLCH)
    const accentL = isDark ? tokens.darkAccentL || tokens.accentL : tokens.accentL;
    const accentC = isDark ? tokens.darkAccentC || tokens.accentC : tokens.accentC;
    const accentH = isDark ? tokens.darkAccentH || tokens.accentH : tokens.accentH;

    root.style.setProperty('--accent', `oklch(${accentL} ${accentC} ${accentH})`);
    // Hover: darker in light mode (-0.04), lighter in dark mode (+0.06)
    const accentHoverL = isDark ? Math.min(accentL + 0.06, 1) : Math.max(accentL - 0.04, 0);
    root.style.setProperty('--accent-hover', `oklch(${accentHoverL} ${accentC} ${accentH})`);
    root.style.setProperty('--brand-accent', `oklch(${accentL} ${accentC} ${accentH})`);

    // Update secondary (analogous to primary)
    const secondaryHue = (tokens.primaryH - 12 + 360) % 360;
    root.style.setProperty('--brand-secondary', `oklch(${Math.min(tokens.primaryL + 0.05, 1)} ${Math.max(tokens.primaryC - 0.02, 0)} ${secondaryHue})`);

    // Update radius
    root.style.setProperty('--radius', `${tokens.radius}rem`);

    // Update font scale
    root.style.fontSize = `${16 * tokens.fontScale}px`;

    // Update shadow intensity with OKLCH-aware colors
    const shadowBase = tokens.shadowIntensity;
    root.style.setProperty('--shadow-sm', `0 1px 2px 0 oklch(0.15 0.0 0 / ${0.05 * shadowBase})`);
    root.style.setProperty('--shadow-md', `0 4px 6px -1px oklch(0.15 0.0 0 / ${0.1 * shadowBase})`);
    root.style.setProperty('--shadow-lg', `0 10px 15px -3px oklch(0.15 0.0 0 / ${0.1 * shadowBase})`);
    root.style.setProperty('--shadow-xl', `0 20px 25px -5px oklch(0.15 0.0 0 / ${0.1 * shadowBase})`);

    // Update spacing scale
    root.style.setProperty('--spacing-scale', `${tokens.spacing}`);

    // Update background style
    const body = document.body;
    body.classList.remove('bg-solid', 'bg-gradient', 'bg-mesh', 'bg-dots');
    body.classList.add(`bg-${tokens.backgroundStyle}`);

    // Update border style
    root.style.setProperty('--border-style', tokens.borderStyle);

    // Update background colors (OKLCH)
    root.style.setProperty('--background-light', `oklch(${tokens.lightBgL} ${tokens.lightBgC} ${tokens.lightBgH})`);
    root.style.setProperty('--background-dark', `oklch(${tokens.darkBgL} ${tokens.darkBgC} ${tokens.darkBgH})`);

    // Update card colors (OKLCH)
    root.style.setProperty('--card-light', `oklch(${tokens.lightCardL} ${tokens.lightCardC} ${tokens.lightCardH})`);
    root.style.setProperty('--card-dark', `oklch(${tokens.darkCardL} ${tokens.darkCardC} ${tokens.darkCardH})`);

    // Update border colors (OKLCH)
    root.style.setProperty('--border-light', `oklch(${tokens.lightBorderL} ${tokens.lightBorderC} ${tokens.lightBorderH})`);
    root.style.setProperty('--border-dark', `oklch(${tokens.darkBorderL} ${tokens.darkBorderC} ${tokens.darkBorderH})`);

    // Update border thickness
    root.style.setProperty('--border-width', `${tokens.borderThickness}px`);
    root.style.setProperty('--border-glow-intensity', `${tokens.borderGlowIntensity}`);

    // Initial theme setup (MutationObserver will handle theme changes)
    const isDark = document.documentElement.classList.contains('dark');
    const bgL = isDark ? tokens.darkBgL : tokens.lightBgL;
    const bgC = isDark ? tokens.darkBgC : tokens.lightBgC;
    const bgH = isDark ? tokens.darkBgH : tokens.lightBgH;
    root.style.setProperty('--background', `oklch(${bgL} ${bgC} ${bgH})`);

    const cardL = isDark ? tokens.darkCardL : tokens.lightCardL;
    const cardC = isDark ? tokens.darkCardC : tokens.lightCardC;
    const cardH = isDark ? tokens.darkCardH : tokens.lightCardH;
    root.style.setProperty('--card', `oklch(${cardL} ${cardC} ${cardH})`);

    const borderL = isDark ? tokens.darkBorderL : tokens.lightBorderL;
    const borderC = isDark ? tokens.darkBorderC : tokens.lightBorderC;
    const borderH = isDark ? tokens.darkBorderH : tokens.lightBorderH;
    root.style.setProperty('--border', `oklch(${borderL} ${borderC} ${borderH})`);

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
    // Complementary color (opposite on color wheel)
    const complementary = (baseHue + 180) % 360;

    // Analogous colors for accent (30 degrees apart)
    const analogous = (baseHue + 30) % 360;

    // Triadic for variety (120 degrees apart)
    const triadic = (baseHue + 120) % 360;

    // Use triadic for accent if it's in the cool range, otherwise use complementary
    const accentHue = triadic > 150 && triadic < 210 ? triadic : analogous;

    // Generate background colors that complement the primary (OKLCH)
    const lightBgHue = (baseHue + 180) % 360; // Complementary for light bg
    const darkBgHue = baseHue; // Same hue for dark bg

    // Generate card colors (slightly different from backgrounds)
    const lightCardHue = lightBgHue; // Same hue as light background
    const darkCardHue = darkBgHue; // Same hue as dark background

    // Apply design rules for theme-appropriate colors (OKLCH values)
    const { lightBgL, lightBgC, darkBgL, darkBgC } = getThemeAppropriateColorsOKLCH(baseHue);

    // Card colors are typically slightly different from backgrounds
    const lightCardL = Math.max(lightBgL - 0.02, 0);
    const lightCardC = Math.max(lightBgC - 0.01, 0);
    const darkCardL = Math.min(darkBgL + 0.02, 1);
    const darkCardC = Math.min(darkBgC + 0.01, 0.1);

    // Generate border colors (derived from card colors with different tones)
    const lightBorderHue = lightCardHue; // Same hue as card
    const darkBorderHue = darkCardHue; // Same hue as card

    // Border colors are typically darker/lighter than cards for contrast
    const lightBorderL = Math.max(lightCardL - 0.1, 0);
    const lightBorderC = Math.min(lightCardC + 0.01, 0.1);
    const darkBorderL = Math.min(darkCardL + 0.1, 1);
    const darkBorderC = Math.min(darkCardC + 0.01, 0.1);

    setTokens(prev => ({
      ...prev,
      primaryH: baseHue,
      accentH: accentHue,
      primaryL: 0.6 + Math.random() * 0.1, // OKLCH lightness
      primaryC: 0.1 + Math.random() * 0.05, // OKLCH chroma
      accentL: 0.6 + Math.random() * 0.1,
      accentC: 0.1 + Math.random() * 0.05,
      // Update background colors to complement the scheme (OKLCH)
      lightBgH: lightBgHue,
      lightBgL: lightBgL,
      lightBgC: lightBgC,
      darkBgH: darkBgHue,
      darkBgL: darkBgL,
      darkBgC: darkBgC,
      // Update card colors (OKLCH)
      lightCardH: lightCardHue,
      lightCardL: lightCardL,
      lightCardC: lightCardC,
      darkCardH: darkCardHue,
      darkCardL: darkCardL,
      darkCardC: darkCardC,
      // Update border colors (OKLCH)
      lightBorderH: lightBorderHue,
      lightBorderL: lightBorderL,
      lightBorderC: lightBorderC,
      darkBorderH: darkBorderHue,
      darkBorderL: darkBorderL,
      darkBorderC: darkBorderC,
    }));
  };

  // Design rules for theme-appropriate colors (OKLCH)
  const getThemeAppropriateColorsOKLCH = (hue: number) => {
    // Determine color family
    const isWarm = (hue >= 0 && hue <= 60) || (hue >= 300 && hue <= 360);
    const isCool = hue >= 180 && hue <= 240;
    const isGreen = hue >= 60 && hue <= 180;

    let lightBgL, lightBgC, darkBgL, darkBgC;

    if (isWarm) {
      // Warm colors (red, orange, yellow, pink) - OKLCH values
      lightBgL = 0.98;  // Very light
      lightBgC = 0.005; // Very low chroma
      darkBgL = 0.08;   // Very dark
      darkBgC = 0.015;  // Low chroma
    } else if (isCool) {
      // Cool colors (blue, purple, cyan) - OKLCH values
      lightBgL = 0.97;  // Light
      lightBgC = 0.008; // Low chroma
      darkBgL = 0.06;   // Very dark
      darkBgC = 0.020;  // Medium-low chroma
    } else if (isGreen) {
      // Green colors - OKLCH values
      lightBgL = 0.96;  // Light
      lightBgC = 0.006; // Low chroma
      darkBgL = 0.07;   // Very dark
      darkBgC = 0.018;  // Medium-low chroma
    } else {
      // Default fallback - OKLCH values
      lightBgL = 0.98;
      lightBgC = 0.005;
      darkBgL = 0.08;
      darkBgC = 0.015;
    }

    return { lightBgL, lightBgC, darkBgL, darkBgC };
  };

  // Legacy HSL function for backward compatibility
  const getThemeAppropriateColors = (hue: number) => {
    // Determine color family
    const isWarm = (hue >= 0 && hue <= 60) || (hue >= 300 && hue <= 360);
    const isCool = hue >= 180 && hue <= 240;
    const isGreen = hue >= 60 && hue <= 180;

    let lightBgSat, lightBgLight, darkBgSat, darkBgLight;

    if (isWarm) {
      // Warm colors (red, orange, yellow, pink)
      lightBgSat = 5;  // Very low saturation for light theme
      lightBgLight = 98; // Very light
      darkBgSat = 15;   // Low saturation for dark theme
      darkBgLight = 8;  // Very dark
    } else if (isCool) {
      // Cool colors (blue, purple, cyan)
      lightBgSat = 8;  // Low saturation for light theme
      lightBgLight = 97; // Light
      darkBgSat = 20;   // Medium-low saturation for dark theme
      darkBgLight = 6;  // Very dark
    } else if (isGreen) {
      // Green colors
      lightBgSat = 6;  // Low saturation for light theme
      lightBgLight = 96; // Light
      darkBgSat = 18;   // Medium-low saturation for dark theme
      darkBgLight = 7;  // Very dark
    } else {
      // Default fallback
      lightBgSat = 5;
      lightBgLight = 98;
      darkBgSat = 15;
      darkBgLight = 8;
    }

    return { lightBgSat, lightBgLight, darkBgSat, darkBgLight };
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
    document.documentElement.style.fontSize = '16px';
  };

  // Generate accent color recommendations based on modern design rules (OKLCH)
  const getAccentRecommendations = (): AccentRecommendation[] => {
    const primaryHue = tokens.primaryH;
    const primaryL = tokens.primaryL;
    const primaryC = tokens.primaryC;

    const recommendations: AccentRecommendation[] = [
      // Complementary (opposite on color wheel) - High contrast, modern
      {
        hue: (primaryHue + 180) % 360,
        name: 'Complementary',
        description: 'High contrast, modern and bold',
        color: `oklch(${primaryL} ${primaryC} ${(primaryHue + 180) % 360})`,
        type: 'complementary'
      },
      // Triadic (120° apart) - Balanced and harmonious
      {
        hue: (primaryHue + 120) % 360,
        name: 'Triadic',
        description: 'Balanced and harmonious',
        color: `oklch(${primaryL} ${primaryC} ${(primaryHue + 120) % 360})`,
        type: 'triadic'
      },
      // Analogous (30° apart) - Subtle and cohesive
      {
        hue: (primaryHue + 30) % 360,
        name: 'Analogous',
        description: 'Subtle and cohesive',
        color: `oklch(${primaryL} ${primaryC} ${(primaryHue + 30) % 360})`,
        type: 'analogous'
      },
      // Split Complementary - Modern alternative to complementary
      {
        hue: (primaryHue + 150) % 360,
        name: 'Split Complementary',
        description: 'Modern alternative to complementary',
        color: `oklch(${primaryL} ${primaryC} ${(primaryHue + 150) % 360})`,
        type: 'split-complementary'
      },
      // Tetradic (90° apart) - Dynamic and vibrant
      {
        hue: (primaryHue + 90) % 360,
        name: 'Tetradic',
        description: 'Dynamic and vibrant',
        color: `oklch(${primaryL} ${primaryC} ${(primaryHue + 90) % 360})`,
        type: 'tetradic'
      },
      // Cool/Warm contrast based on primary color temperature
      ...(primaryHue >= 0 && primaryHue <= 60 || primaryHue >= 300 && primaryHue <= 360 ?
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

  // Recalculate derived colors (card, border, muted) from background colors
  const recalculateDerivedColors = () => {
    setTokens(prev => {
      // Card colors are slightly different from backgrounds
      const lightCardL = Math.max(prev.lightBgL - 0.02, 0);
      const lightCardC = Math.max(prev.lightBgC - 0.01, 0);
      const darkCardL = Math.min(prev.darkBgL + 0.02, 1);
      const darkCardC = Math.min(prev.darkBgC + 0.01, 0.1);

      // Border colors are darker/lighter than cards for contrast
      const lightBorderL = Math.max(lightCardL - 0.1, 0);
      const darkBorderL = Math.min(darkCardL + 0.1, 1);

      return {
        ...prev,
        // Card uses background hue
        lightCardL,
        lightCardC,
        lightCardH: prev.lightBgH,
        darkCardL,
        darkCardC,
        darkCardH: prev.darkBgH,
        // Border uses card hue with stronger contrast
        lightBorderL,
        lightBorderC: lightCardC,
        lightBorderH: prev.lightBgH,
        darkBorderL,
        darkBorderC: darkCardC,
        darkBorderH: prev.darkBgH,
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
