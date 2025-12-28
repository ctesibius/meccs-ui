import { useKeyboard } from './use-keyboard';

export interface UseKeyboardShortcutOptions {
  /**
   * Whether the shortcut is enabled
   * @default true
   */
  enabled?: boolean;
  /**
   * Scopes for the shortcut (future: different shortcuts per route/component)
   * @default []
   */
  scopes?: string[];
}

/**
 * Simplified hook for registering a single keyboard shortcut.
 * Wrapper around useKeyboard for convenience.
 *
 * @example
 * ```tsx
 * // Global shortcut
 * useKeyboardShortcut('Ctrl+K', () => {
 *   openSearch();
 * });
 *
 * // Conditional shortcut
 * useKeyboardShortcut('Escape', () => {
 *   closeModal();
 * }, { enabled: isModalOpen });
 * ```
 */
export function useKeyboardShortcut(
  shortcut: string,
  handler: () => void,
  options: UseKeyboardShortcutOptions = {}
) {
  const { enabled = true, scopes = [] } = options;

  useKeyboard(
    {
      [shortcut]: (event) => {
        // Prevent default browser behavior for common shortcuts
        if (
          shortcut.includes('Ctrl') ||
          shortcut.includes('Meta') ||
          shortcut.includes('Alt')
        ) {
          event.preventDefault();
        }
        handler();
      },
    },
    { enabled }
  );
}

