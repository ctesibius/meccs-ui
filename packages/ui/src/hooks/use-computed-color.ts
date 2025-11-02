import { useState, useEffect } from "react";

/**
 * Hook to resolve CSS variables to computed color values
 * This is needed for SVG elements which don't resolve CSS variables properly
 */
export function useComputedColor(colorValue: string): string {
  const [computedColor, setComputedColor] = useState<string>(colorValue);

  useEffect(() => {
    if (!colorValue.startsWith("var(--")) {
      setComputedColor(colorValue);
      return;
    }

    // Extract the variable name
    const match = colorValue.match(/var\(--([^)]+)\)/);
    if (!match) {
      setComputedColor(colorValue);
      return;
    }

    const varName = match[1];

    try {
      if (typeof window !== "undefined") {
        const root = document.documentElement;
        const value = getComputedStyle(root).getPropertyValue(`--${varName}`).trim();
        if (value) {
          setComputedColor(value);
        } else {
          setComputedColor(colorValue);
        }
      }
    } catch (e) {
      setComputedColor(colorValue);
    }
  }, [colorValue]);

  return computedColor;
}

