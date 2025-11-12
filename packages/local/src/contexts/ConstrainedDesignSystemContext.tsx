import { ReactNode, useEffect } from 'react';
import { DesignSystemProvider, useDesignSystem } from '@ctesibius/meccs-ui';
import { createContext, useContext } from 'react';

/**
 * Constrained Design Tokens Interface
 * Only allows branding colors (primary/accent) to be customized
 * All other design tokens (background, card, border, sidebar) are locked
 */
interface ConstrainedBrandingTokens {
  // Branding Colors - Light Mode
  primaryL: number;
  primaryC: number;
  primaryH: number;
  accentL: number;
  accentC: number;
  accentH: number;
  // Branding Colors - Dark Mode
  darkPrimaryL: number;
  darkPrimaryC: number;
  darkPrimaryH: number;
  darkAccentL: number;
  darkAccentC: number;
  darkAccentH: number;
}

interface ConstrainedDesignSystemContextType {
  tokens: ConstrainedBrandingTokens;
  updateBrandingColor: (
    key: keyof ConstrainedBrandingTokens,
    value: number
  ) => void;
  generateColorScheme: (baseHue: number) => void;
  randomizeColors: () => void;
  resetDefaults: () => void;
  getAccentRecommendations: () => ReturnType<
    ReturnType<typeof useDesignSystem>['getAccentRecommendations']
  >;
}

const ConstrainedDesignSystemContext = createContext<
  ConstrainedDesignSystemContextType | undefined
>(undefined);

/**
 * Constrained DesignSystemProvider
 *
 * Wraps the library's DesignSystemProvider but only exposes branding colors.
 * All UI design tokens (background, card, border, sidebar) are locked to prevent
 * users from breaking the UI design.
 *
 * This ensures:
 * - Users can customize organization branding (primary/accent colors)
 * - UI structure remains consistent (background, card, border, sidebar from index.css)
 * - Design integrity is maintained
 */
export function ConstrainedDesignSystemProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DesignSystemProvider>
      <ConstrainedDesignSystemProviderInner>
        {children}
      </ConstrainedDesignSystemProviderInner>
    </DesignSystemProvider>
  );
}

function ConstrainedDesignSystemProviderInner({
  children,
}: {
  children: ReactNode;
}) {
  const libraryContext = useDesignSystem();

  // Set recommended accent color (orange/coral) for organization branding
  // Complementary to blue primary (240°) = 60° (orange)
  useEffect(() => {
    // Update accent hue to orange (60°) - complementary to blue primary
    libraryContext.updateToken('accentH', 60);
    libraryContext.updateToken('darkAccentH', 60);
    // Optionally adjust lightness/chroma for better contrast
    // Keeping current values but can be adjusted if needed
  }, []); // Run once on mount

  // Extract only branding tokens (filter out UI colors)
  const constrainedTokens: ConstrainedBrandingTokens = {
    primaryL: libraryContext.tokens.primaryL,
    primaryC: libraryContext.tokens.primaryC,
    primaryH: libraryContext.tokens.primaryH,
    accentL: libraryContext.tokens.accentL,
    accentC: libraryContext.tokens.accentC,
    accentH: libraryContext.tokens.accentH,
    darkPrimaryL: libraryContext.tokens.darkPrimaryL,
    darkPrimaryC: libraryContext.tokens.darkPrimaryC,
    darkPrimaryH: libraryContext.tokens.darkPrimaryH,
    darkAccentL: libraryContext.tokens.darkAccentL,
    darkAccentC: libraryContext.tokens.darkAccentC,
    darkAccentH: libraryContext.tokens.darkAccentH,
  };

  // Constrained update function - only allows branding color updates
  const updateBrandingColor = (
    key: keyof ConstrainedBrandingTokens,
    value: number
  ) => {
    // Only allow updates to branding colors
    if (
      key === 'primaryL' ||
      key === 'primaryC' ||
      key === 'primaryH' ||
      key === 'accentL' ||
      key === 'accentC' ||
      key === 'accentH' ||
      key === 'darkPrimaryL' ||
      key === 'darkPrimaryC' ||
      key === 'darkPrimaryH' ||
      key === 'darkAccentL' ||
      key === 'darkAccentC' ||
      key === 'darkAccentH'
    ) {
      libraryContext.updateToken(key, value);
    } else {
      console.warn(
        `[ConstrainedDesignSystem] Attempted to update locked token: ${key}. Only branding colors (primary/accent) can be customized.`
      );
    }
  };

  // Pass through safe functions
  const generateColorScheme = (baseHue: number) => {
    libraryContext.generateColorScheme(baseHue);
  };

  const randomizeColors = () => {
    libraryContext.randomizeColors();
  };

  const resetDefaults = () => {
    libraryContext.resetDefaults();
  };

  const getAccentRecommendations = () => {
    return libraryContext.getAccentRecommendations();
  };

  return (
    <ConstrainedDesignSystemContext.Provider
      value={{
        tokens: constrainedTokens,
        updateBrandingColor,
        generateColorScheme,
        randomizeColors,
        resetDefaults,
        getAccentRecommendations,
      }}
    >
      {children}
    </ConstrainedDesignSystemContext.Provider>
  );
}

/**
 * Hook to use the constrained design system
 * Only exposes branding colors, preventing UI design breaking changes
 */
export function useConstrainedDesignSystem() {
  const context = useContext(ConstrainedDesignSystemContext);
  if (!context) {
    throw new Error(
      'useConstrainedDesignSystem must be used within ConstrainedDesignSystemProvider'
    );
  }
  return context;
}

