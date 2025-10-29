import { useEffect } from 'react';

interface UseKeyboardOptions {
  enabled?: boolean;
}

export function useKeyboard(
  handlers: Record<string, (event: KeyboardEvent) => void>,
  options: UseKeyboardOptions = {}
) {
  const { enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const handler = handlers[event.key];
      if (handler) {
        handler(event);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handlers, enabled]);
}