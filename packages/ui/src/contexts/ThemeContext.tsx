import * as React from "react";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: "light" | "dark";
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
  attribute?: string;
  enableSystem?: boolean;
}

/**
 * ThemeProvider that manages light/dark/system theme switching.
 * Works seamlessly with DesignSystemProvider to update colors based on theme.
 *
 * @example
 * ```tsx
 * import { ThemeProvider, DesignSystemProvider } from "@ctesibius/meccs-ui";
 *
 * function App() {
 *   return (
 *     <ThemeProvider defaultTheme="system" enableSystem>
 *       <DesignSystemProvider>
 *         <YourApp />
 *       </DesignSystemProvider>
 *     </ThemeProvider>
 *   );
 * }
 * ```
 */
export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "meccs-ui-theme",
  attribute = "class",
  enableSystem = true,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(() => {
    if (typeof window === "undefined") return defaultTheme;
    // Check if there's a stored theme in localStorage
    const stored = localStorage.getItem(storageKey) as Theme;
    if (stored) return stored;
    // If no stored theme, detect from current DOM state (for Storybook compatibility)
    const root = window.document.documentElement;
    if (root.classList.contains("dark")) {
      return "dark";
    } else if (root.classList.contains("light")) {
      return "light";
    }
    return defaultTheme;
  });

  const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    // First, check current DOM state (for Storybook compatibility)
    const root = window.document.documentElement;
    if (root.classList.contains("dark")) {
      return "dark";
    } else if (root.classList.contains("light")) {
      return "light";
    }
    // Fall back to stored theme or default
    const stored = localStorage.getItem(storageKey) as Theme;
    const currentTheme = stored || defaultTheme;
    if (currentTheme === "system" && enableSystem) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return currentTheme === "system" ? "dark" : currentTheme;
  });

  React.useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");

    let resolved: "light" | "dark" = theme === "system" ? "dark" : theme;
    if (theme === "system" && enableSystem) {
      resolved = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    root.classList.add(resolved);
    setResolvedTheme(resolved);

    // Update attribute if specified
    if (attribute !== "class") {
      root.setAttribute(attribute, resolved);
    }
  }, [theme, enableSystem, attribute]);

  React.useEffect(() => {
    if (theme === "system" && enableSystem) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => {
        const root = window.document.documentElement;
        root.classList.remove("light", "dark");
        const resolved = mediaQuery.matches ? "dark" : "light";
        root.classList.add(resolved);
        setResolvedTheme(resolved);
        if (attribute !== "class") {
          root.setAttribute(attribute, resolved);
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [theme, enableSystem, attribute]);

  const setTheme = React.useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem(storageKey, newTheme);
    }
  }, [storageKey]);

  const value = React.useMemo(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
    }),
    [theme, setTheme, resolvedTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Hook to access theme context
 * @returns Theme context with theme, setTheme, and resolvedTheme
 */
export function useTheme() {
  const context = React.useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

