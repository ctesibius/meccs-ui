import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Extended tokens that go beyond the library's scope
interface ExtendedDesignTokens {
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
  // Design properties
  radius: number;
  fontScale: number;
  shadowIntensity: number;
  spacing: number;
  // Style properties
  backgroundStyle: 'solid' | 'gradient' | 'mesh' | 'dots';
  borderStyle: 'solid' | 'dashed' | 'dotted' | 'none';
  borderThickness: number;
  borderGlowIntensity: number;
}

interface DemoDesignSystemContextType {
  tokens: ExtendedDesignTokens;
  updateToken: (key: keyof ExtendedDesignTokens, value: number | string) => void;
  resetDefaults: () => void;
}

// Default extended tokens
const defaultExtendedTokens: ExtendedDesignTokens = {
  // Background colors - OpenAI inspired (OKLCH)
  lightBgL: 0.94,  // Light gray background
  lightBgC: 0.0,
  lightBgH: 0,
  darkBgL: 0.20,  // Lighter than sidebar in dark mode
  darkBgC: 0.0,
  darkBgH: 0,
  // Card colors - OpenAI inspired (OKLCH)
  lightCardL: 0.98,  // Lighter than background in light mode (same direction as dark mode)
  lightCardC: 0.0,
  lightCardH: 0,
  darkCardL: 0.25,
  darkCardC: 0.0,
  darkCardH: 0,
  // Border colors (OKLCH)
  lightBorderL: 0.90,
  lightBorderC: 0.0,
  lightBorderH: 0,
  darkBorderL: 0.30,
  darkBorderC: 0.0,
  darkBorderH: 0,
  // Design properties
  radius: 0.5,
  fontScale: 1,
  shadowIntensity: 1,
  spacing: 1,
  // Style properties
  backgroundStyle: 'solid',
  borderStyle: 'solid',
  borderThickness: 1,
  borderGlowIntensity: 0,
};

const DemoDesignSystemContext = createContext<DemoDesignSystemContextType | undefined>(undefined);

// Inner provider component that can use the library's DesignSystemContext
function DemoDesignSystemProviderInner({ children, tokens, setTokens }: { children: ReactNode; tokens: ExtendedDesignTokens; setTokens: React.Dispatch<React.SetStateAction<ExtendedDesignTokens>> }) {
  // Directly apply CSS variables based on current theme
  useEffect(() => {
    const root = document.documentElement;
    const isDark = root.classList.contains('dark');

    // Update background
    const bgL = isDark ? tokens.darkBgL : tokens.lightBgL;
    const bgC = isDark ? tokens.darkBgC : tokens.lightBgC;
    const bgH = isDark ? tokens.darkBgH : tokens.lightBgH;
    root.style.setProperty('--background', `oklch(${bgL} ${bgC} ${bgH})`);

    // Update card
    const cardL = isDark ? tokens.darkCardL : tokens.lightCardL;
    const cardC = isDark ? tokens.darkCardC : tokens.lightCardC;
    const cardH = isDark ? tokens.darkCardH : tokens.lightCardH;
    root.style.setProperty('--card', `oklch(${cardL} ${cardC} ${cardH})`);

    // Update popover (same as card)
    root.style.setProperty('--popover', `oklch(${cardL} ${cardC} ${cardH})`);

    // Update border and input
    const borderL = isDark ? tokens.darkBorderL : tokens.lightBorderL;
    const borderC = isDark ? tokens.darkBorderC : tokens.lightBorderC;
    const borderH = isDark ? tokens.darkBorderH : tokens.lightBorderH;
    root.style.setProperty('--border', `oklch(${borderL} ${borderC} ${borderH})`);
    root.style.setProperty('--input', `oklch(${borderL} ${borderC} ${borderH})`);

    // Update muted colors (slightly lighter than card)
    const mutedL = isDark ? Math.min(cardL + 0.05, 0.35) : 0.96;
    root.style.setProperty('--muted', `oklch(${mutedL} 0 0)`);
  }, [
    tokens.lightBgL, tokens.lightBgC, tokens.lightBgH,
    tokens.lightCardL, tokens.lightCardC, tokens.lightCardH,
    tokens.lightBorderL, tokens.lightBorderC, tokens.lightBorderH,
    tokens.darkBgL, tokens.darkBgC, tokens.darkBgH,
    tokens.darkCardL, tokens.darkCardC, tokens.darkCardH,
    tokens.darkBorderL, tokens.darkBorderC, tokens.darkBorderH
  ]);

  // Listen for theme changes and re-apply
  useEffect(() => {
    const root = document.documentElement;
    const handleThemeChange = () => {
      const isDark = root.classList.contains('dark');

      // Update background
      const bgL = isDark ? tokens.darkBgL : tokens.lightBgL;
      const bgC = isDark ? tokens.darkBgC : tokens.lightBgC;
      const bgH = isDark ? tokens.darkBgH : tokens.lightBgH;
      root.style.setProperty('--background', `oklch(${bgL} ${bgC} ${bgH})`);

      // Update card
      const cardL = isDark ? tokens.darkCardL : tokens.lightCardL;
      const cardC = isDark ? tokens.darkCardC : tokens.lightCardC;
      const cardH = isDark ? tokens.darkCardH : tokens.lightCardH;
      root.style.setProperty('--card', `oklch(${cardL} ${cardC} ${cardH})`);
      root.style.setProperty('--popover', `oklch(${cardL} ${cardC} ${cardH})`);

      // Update border
      const borderL = isDark ? tokens.darkBorderL : tokens.lightBorderL;
      const borderC = isDark ? tokens.darkBorderC : tokens.lightBorderC;
      const borderH = isDark ? tokens.darkBorderH : tokens.lightBorderH;
      root.style.setProperty('--border', `oklch(${borderL} ${borderC} ${borderH})`);
      root.style.setProperty('--input', `oklch(${borderL} ${borderC} ${borderH})`);

      // Update muted
      const mutedL = isDark ? Math.min(cardL + 0.05, 0.35) : 0.96;
      root.style.setProperty('--muted', `oklch(${mutedL} 0 0)`);
    };

    const observer = new MutationObserver(handleThemeChange);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, [tokens]);

  // Store theme-specific color variables for reference in UI (read-only)
  useEffect(() => {
    const root = document.documentElement;

    // Store background colors for UI display (library controls actual --background)
    root.style.setProperty('--background-light', `oklch(${tokens.lightBgL} ${tokens.lightBgC} ${tokens.lightBgH})`);
    root.style.setProperty('--background-dark', `oklch(${tokens.darkBgL} ${tokens.darkBgC} ${tokens.darkBgH})`);

    // Store card colors for UI display (library controls actual --card)
    root.style.setProperty('--card-light', `oklch(${tokens.lightCardL} ${tokens.lightCardC} ${tokens.lightCardH})`);
    root.style.setProperty('--card-dark', `oklch(${tokens.darkCardL} ${tokens.darkCardC} ${tokens.darkCardH})`);

    // Store border colors for UI display (library controls actual --border)
    root.style.setProperty('--border-light', `oklch(${tokens.lightBorderL} ${tokens.lightBorderC} ${tokens.lightBorderH})`);
    root.style.setProperty('--border-dark', `oklch(${tokens.darkBorderL} ${tokens.darkBorderC} ${tokens.darkBorderH})`);

    // Note: Actual --background, --card, --border are now controlled by library DesignSystemContext
  }, [tokens]);

  // Apply design properties
  useEffect(() => {
    const root = document.documentElement;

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

    // Update border thickness
    root.style.setProperty('--border-width', `${tokens.borderThickness}px`);
    root.style.setProperty('--border-glow-intensity', `${tokens.borderGlowIntensity}`);
  }, [tokens]);

  const updateToken = (key: keyof ExtendedDesignTokens, value: number | string) => {
    setTokens(prev => ({ ...prev, [key]: value }));
  };

  const resetDefaults = () => {
    setTokens(defaultExtendedTokens);
    document.documentElement.style.fontSize = '16px';
  };

  return (
    <DemoDesignSystemContext.Provider value={{ tokens, updateToken, resetDefaults }}>
      {children}
    </DemoDesignSystemContext.Provider>
  );
}

// Outer provider wrapper that creates state
export function DemoDesignSystemProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<ExtendedDesignTokens>(defaultExtendedTokens);

  return <DemoDesignSystemProviderInner children={children} tokens={tokens} setTokens={setTokens} />;
}

export function useDemoDesignSystem() {
  const context = useContext(DemoDesignSystemContext);
  if (!context) {
    throw new Error('useDemoDesignSystem must be used within DemoDesignSystemProvider');
  }
  return context;
}

