/**
 * Table Persistence Hook
 * Save/restore table state (column widths, order, visibility) to localStorage
 */

import { useEffect, useState } from 'react';
import type { ColumnSizingState, VisibilityState } from '@tanstack/react-table';

export interface TablePersistenceOptions {
  storageKey: string;
  persistColumnSizing?: boolean;
  persistColumnOrder?: boolean;
  persistColumnVisibility?: boolean;
}

export interface TablePersistenceState {
  columnSizing?: ColumnSizingState;
  columnOrder?: string[];
  columnVisibility?: VisibilityState;
}

export function useTablePersistence<TData>(options: TablePersistenceOptions) {
  const {
    storageKey,
    persistColumnSizing = true,
    persistColumnOrder = true,
    persistColumnVisibility = true,
  } = options;

  const [persistedState, setPersistedState] = useState<TablePersistenceState>(() => {
    if (typeof window === 'undefined') return {};

    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.warn('Failed to load persisted table state:', error);
    }

    return {};
  });

  // Save state to localStorage
  const saveState = (updates: Partial<TablePersistenceState>) => {
    if (typeof window === 'undefined') return;

    try {
      const newState = { ...persistedState, ...updates };
      localStorage.setItem(storageKey, JSON.stringify(newState));
      setPersistedState(newState);
    } catch (error) {
      console.warn('Failed to save persisted table state:', error);
    }
  };

  // Clear persisted state
  const clearState = () => {
    if (typeof window === 'undefined') return;

    try {
      localStorage.removeItem(storageKey);
      setPersistedState({});
    } catch (error) {
      console.warn('Failed to clear persisted table state:', error);
    }
  };

  return {
    persistedState,
    saveState,
    clearState,
    persistColumnSizing,
    persistColumnOrder,
    persistColumnVisibility,
  };
}

