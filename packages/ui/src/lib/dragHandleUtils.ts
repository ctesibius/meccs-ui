import * as React from 'react';

/**
 * Utility hook for managing drag handle refs for sortable items
 * Ensures refs are properly created and cleaned up when items are added/removed
 */
export function useDragHandleRefs<T extends string | number>() {
  const refs = React.useRef<Map<T, React.MutableRefObject<{ attributes: any; listeners: any } | null>>>(new Map());

  // Get or create a ref for an item ID
  const getRef = React.useCallback((id: T) => {
    if (!id) {
      const ref = { current: null as { attributes: any; listeners: any } | null };
      return ref;
    }
    if (!refs.current.has(id)) {
      const ref = { current: null as { attributes: any; listeners: any } | null };
      refs.current.set(id, ref);
    }
    return refs.current.get(id)!;
  }, []);

  // Clean up refs for items that no longer exist
  const cleanup = React.useCallback((currentIds: Set<T>) => {
    refs.current.forEach((_, id) => {
      if (!currentIds.has(id)) {
        refs.current.delete(id);
      }
    });
  }, []);

  return { getRef, cleanup, refs };
}

/**
 * Utility hook for managing column pinning state
 * Ensures pinning state is cleaned up when columns are removed
 */
export function useColumnPinningState(
  columns: Array<{ id?: string; accessorKey?: string | ((row: any) => any) }>,
  enableColumnPinning: boolean
) {
  const [columnPinning, setColumnPinning] = React.useState<Record<string, 'left' | 'right' | false>>({});

  // Clean up pinning state for removed columns
  React.useEffect(() => {
    if (enableColumnPinning) {
      const currentColumnIds = new Set(
        columns.map((col) => {
          const colId = col.id || (typeof col.accessorKey === 'string' ? col.accessorKey : '');
          return colId || '';
        }).filter(Boolean)
      );

      // Remove pinning state for columns that no longer exist
      setColumnPinning((prev) => {
        const newPinning: Record<string, 'left' | 'right' | false> = {};
        Object.keys(prev).forEach((columnId) => {
          if (currentColumnIds.has(columnId)) {
            newPinning[columnId] = prev[columnId];
          }
        });
        return newPinning;
      });
    }
  }, [columns, enableColumnPinning]);

  return [columnPinning, setColumnPinning] as const;
}

