import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface DesignTokens {
  primaryHue: number;
  primarySat: number;
  primaryLight: number;
  accentHue: number;
  accentSat: number;
  accentLight: number;
  radius: number;
  fontScale: number;
  shadowIntensity: number;
  spacing: number;
  backgroundStyle: 'solid' | 'gradient' | 'mesh' | 'dots';
  borderStyle: 'solid' | 'dashed' | 'dotted' | 'none';
}

interface DesignSystemContextType {
  tokens: DesignTokens;
  updateToken: (key: keyof DesignTokens, value: number) => void;
  generateColorScheme: (baseHue: number) => void;
  randomizeColors: () => void;
  resetDefaults: () => void;
}

const defaultTokens: DesignTokens = {
  primaryHue: 262,
  primarySat: 80,
  primaryLight: 50,
  accentHue: 180,
  accentSat: 70,
  accentLight: 50,
  radius: 0.75,
  fontScale: 1,
  shadowIntensity: 1,
  spacing: 1,
  backgroundStyle: 'gradient',
  borderStyle: 'solid',
};

const DesignSystemContext = createContext<DesignSystemContextType | undefined>(undefined);

export function DesignSystemProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<DesignTokens>(defaultTokens);

  useEffect(() => {
    const root = document.documentElement;
    
    // Update primary colors
    root.style.setProperty('--primary', `${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%`);
    root.style.setProperty('--primary-hover', `${tokens.primaryHue} ${tokens.primarySat}% ${Math.max(tokens.primaryLight - 5, 0)}%`);
    root.style.setProperty('--brand-primary', `${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%`);
    root.style.setProperty('--ring', `${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%`);
    
    // Update accent colors
    root.style.setProperty('--accent', `${tokens.accentHue} ${tokens.accentSat}% ${tokens.accentLight}%`);
    root.style.setProperty('--accent-hover', `${tokens.accentHue} ${tokens.accentSat}% ${Math.max(tokens.accentLight - 5, 0)}%`);
    root.style.setProperty('--brand-accent', `${tokens.accentHue} ${tokens.accentSat}% ${tokens.accentLight}%`);
    
    // Update secondary (analogous to primary)
    const secondaryHue = (tokens.primaryHue - 12 + 360) % 360;
    root.style.setProperty('--brand-secondary', `${secondaryHue} ${Math.max(tokens.primarySat - 10, 0)}% ${Math.min(tokens.primaryLight + 5, 100)}%`);
    
    // Update radius
    root.style.setProperty('--radius', `${tokens.radius}rem`);
    
    // Update font scale
    root.style.fontSize = `${16 * tokens.fontScale}px`;
    
    // Update shadow intensity
    const shadowBase = tokens.shadowIntensity;
    root.style.setProperty('--shadow-sm', `0 1px 2px 0 hsl(262 15% 15% / ${0.05 * shadowBase})`);
    root.style.setProperty('--shadow-md', `0 4px 6px -1px hsl(262 15% 15% / ${0.1 * shadowBase})`);
    root.style.setProperty('--shadow-lg', `0 10px 15px -3px hsl(262 15% 15% / ${0.1 * shadowBase})`);
    root.style.setProperty('--shadow-xl', `0 20px 25px -5px hsl(262 15% 15% / ${0.1 * shadowBase})`);
    
    // Update spacing scale
    root.style.setProperty('--spacing-scale', `${tokens.spacing}`);
    
    // Update background style
    const body = document.body;
    body.classList.remove('bg-solid', 'bg-gradient', 'bg-mesh', 'bg-dots');
    body.classList.add(`bg-${tokens.backgroundStyle}`);
    
    // Update border style
    root.style.setProperty('--border-style', tokens.borderStyle);
  }, [tokens]);

  const updateToken = (key: keyof DesignTokens, value: number) => {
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
    
    setTokens(prev => ({
      ...prev,
      primaryHue: baseHue,
      accentHue: accentHue,
      primarySat: 75 + Math.random() * 10,
      accentSat: 65 + Math.random() * 10,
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
    document.documentElement.style.fontSize = '16px';
  };

  return (
    <DesignSystemContext.Provider value={{ tokens, updateToken, generateColorScheme, randomizeColors, resetDefaults }}>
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
