import { useState, useEffect } from 'react';

/**
 * Hook to detect and track theme changes (light/dark mode)
 * Listens for changes to the 'dark' class on document.documentElement
 *
 * @returns Current theme state ('light' or 'dark')
 */
export function useTheme(): 'light' | 'dark' {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;

    // Check initial theme
    const updateTheme = () => {
      setTheme(root.classList.contains('dark') ? 'dark' : 'light');
    };

    // Create observer to watch for class changes
    const observer = new MutationObserver(updateTheme);

    // Observe changes to the class attribute
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // Also listen to system theme changes (if using prefers-color-scheme)
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      // Only update if theme is set to system or not explicitly set
      updateTheme();
    };
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);

  return theme;
}

