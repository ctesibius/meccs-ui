import { useState, useRef, useEffect, useCallback } from 'react';

export interface UseListNavigationOptions<T> {
  /**
   * Array of items to navigate through
   */
  items: T[];
  /**
   * Callback when an item is selected (Enter key)
   */
  onSelect: (item: T, index: number) => void;
  /**
   * Callback when navigation is cancelled (Escape key)
   */
  onCancel?: () => void;
  /**
   * Whether keyboard navigation is enabled
   * @default true
   */
  enabled?: boolean;
  /**
   * Initial selected index
   * @default -1
   */
  initialIndex?: number;
  /**
   * Whether to loop around at the ends (wrap from last to first and vice versa)
   * @default false
   */
  loop?: boolean;
}

export interface UseListNavigationReturn {
  /**
   * Currently selected index (-1 means no selection)
   */
  selectedIndex: number;
  /**
   * Keyboard event handler to attach to the container element
   */
  handleKeyDown: (e: React.KeyboardEvent) => void;
  /**
   * Manually set the selected index
   */
  setSelectedIndex: (index: number) => void;
  /**
   * Ref to attach to the selected item element for auto-scrolling
   */
  selectedItemRef: React.RefObject<HTMLElement>;
}

/**
 * Hook for keyboard navigation in lists (ArrowUp/Down, Enter, Escape).
 * Extracted from SearchBlock for reuse across components.
 *
 * @example
 * ```tsx
 * const { selectedIndex, handleKeyDown, selectedItemRef } = useListNavigation({
 *   items: results,
 *   onSelect: (result, index) => handleResultClick(result),
 *   onCancel: () => closePopover(),
 *   enabled: isOpen
 * });
 *
 * return (
 *   <div onKeyDown={handleKeyDown}>
 *     {results.map((result, index) => (
 *       <div
 *         key={result.id}
 *         ref={selectedIndex === index ? selectedItemRef : null}
 *         className={selectedIndex === index ? 'selected' : ''}
 *       >
 *         {result.label}
 *       </div>
 *     ))}
 *   </div>
 * );
 * ```
 */
export function useListNavigation<T>(
  options: UseListNavigationOptions<T>
): UseListNavigationReturn {
  const {
    items,
    onSelect,
    onCancel,
    enabled = true,
    initialIndex = -1,
    loop = false,
  } = options;

  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const selectedItemRef = useRef<HTMLElement>(null);

  // Reset selected index when items change
  useEffect(() => {
    if (items.length === 0) {
      setSelectedIndex(-1);
    } else if (selectedIndex >= items.length) {
      setSelectedIndex(items.length - 1);
    }
  }, [items.length, selectedIndex]);

  // Scroll selected item into view
  useEffect(() => {
    if (selectedIndex >= 0 && selectedItemRef.current) {
      selectedItemRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [selectedIndex]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!enabled || items.length === 0) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => {
            if (prev < items.length - 1) {
              return prev + 1;
            }
            // Loop to first item if enabled
            if (loop && items.length > 0) {
              return 0;
            }
            return prev;
          });
          break;

        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => {
            if (prev > 0) {
              return prev - 1;
            }
            // Loop to last item if enabled
            if (loop && items.length > 0) {
              return items.length - 1;
            }
            // Reset to -1 if at the top and not looping
            return -1;
          });
          break;

        case 'Enter':
          e.preventDefault();
          if (selectedIndex >= 0 && selectedIndex < items.length) {
            const selectedItem = items[selectedIndex];
            onSelect(selectedItem, selectedIndex);
            setSelectedIndex(-1);
          }
          break;

        case 'Escape':
          e.preventDefault();
          if (onCancel) {
            onCancel();
          }
          setSelectedIndex(-1);
          break;
      }
    },
    [enabled, items, selectedIndex, loop, onSelect, onCancel]
  );

  return {
    selectedIndex,
    handleKeyDown,
    setSelectedIndex,
    selectedItemRef,
  };
}

