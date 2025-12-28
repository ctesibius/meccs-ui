import { useEffect, useRef } from 'react';

interface UseKeyboardOptions {
  enabled?: boolean;
  target?: HTMLElement | null;
}

/**
 * Normalizes a key combination string to a consistent format.
 * Supports: "Escape", "Ctrl+K", "Shift+Enter", "Meta+S", "Alt+F4"
 */
function normalizeKey(shortcut: string): string {
  return shortcut
    .split('+')
    .map((part) => part.trim())
    .map((part) => {
      // Normalize modifier keys
      const lower = part.toLowerCase();
      if (lower === 'ctrl' || lower === 'control') return 'Ctrl';
      if (lower === 'meta' || lower === 'cmd') return 'Meta';
      if (lower === 'alt') return 'Alt';
      if (lower === 'shift') return 'Shift';
      // Capitalize single letter keys
      if (part.length === 1) return part.toUpperCase();
      // Preserve special keys as-is (Escape, Enter, ArrowUp, etc.)
      return part;
    })
    .sort((a, b) => {
      // Sort modifiers first, then the main key
      const modifierOrder = ['Ctrl', 'Meta', 'Alt', 'Shift'];
      const aIndex = modifierOrder.indexOf(a);
      const bIndex = modifierOrder.indexOf(b);
      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      return 0;
    })
    .join('+');
}

/**
 * Checks if a keyboard event matches a normalized key combination.
 */
function matchesKey(event: KeyboardEvent, normalizedKey: string): boolean {
  const parts = normalizedKey.split('+');
  const modifiers: string[] = [];
  let mainKey = '';

  for (const part of parts) {
    if (['Ctrl', 'Meta', 'Alt', 'Shift'].includes(part)) {
      modifiers.push(part);
    } else {
      mainKey = part;
    }
  }

  // Check that all required modifiers are pressed
  if (modifiers.includes('Ctrl') && !event.ctrlKey) return false;
  if (modifiers.includes('Meta') && !event.metaKey) return false;
  if (modifiers.includes('Alt') && !event.altKey) return false;
  if (modifiers.includes('Shift') && !event.shiftKey) return false;

  // Check main key
  if (mainKey) {
    // Normalize the event key for comparison
    const eventKey = event.key.length === 1 ? event.key.toUpperCase() : event.key;
    return eventKey === mainKey;
  }

  return false;
}

export function useKeyboard(
  handlers: Record<string, (event: KeyboardEvent) => void>,
  options: UseKeyboardOptions = {}
) {
  const { enabled = true, target = null } = options;
  const handlersRef = useRef(handlers);

  // Update handlers ref when handlers change
  useEffect(() => {
    handlersRef.current = handlers;
  }, [handlers]);

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Normalize all handler keys for comparison
      const normalizedHandlers: Record<string, (event: KeyboardEvent) => void> = {};
      for (const [key, handler] of Object.entries(handlersRef.current)) {
        normalizedHandlers[normalizeKey(key)] = handler;
      }

      // Try exact match first (for backward compatibility)
      if (normalizedHandlers[event.key]) {
        normalizedHandlers[event.key](event);
        return;
      }

      // Try normalized key match
      const normalizedEventKey = normalizeKey(event.key);
      if (normalizedHandlers[normalizedEventKey]) {
        normalizedHandlers[normalizedEventKey](event);
        return;
      }

      // Try combination match
      for (const [normalizedKey, handler] of Object.entries(normalizedHandlers)) {
        if (matchesKey(event, normalizedKey)) {
          handler(event);
          return;
        }
      }
    };

    const targetElement = target || document;
    targetElement.addEventListener('keydown', handleKeyDown);

    return () => {
      targetElement.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled, target]);
}