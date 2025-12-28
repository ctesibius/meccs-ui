/**
 * Data Table Advanced Types
 * Type definitions for DataTableAdvanced component
 */

import * as React from 'react';
import type { ColumnDef } from '@tanstack/react-table';

// Extended column definition with advanced features
export interface AdvancedColumnDef<TData, TValue> extends ColumnDef<TData, TValue> {
  minWidth?: number;
  maxWidth?: number;
  format?: 'currency' | 'percentage' | 'date' | 'number' | 'text' | ((value: unknown) => string);
  formatOptions?: Record<string, unknown>;
  renderer?: 'badge' | 'progress' | 'avatar' | 'link' | ((props: { value: TValue; row: TData; column: ColumnDef<TData, TValue> }) => React.ReactNode);
  validation?: {
    required?: boolean;
    min?: number;
    max?: number;
    pattern?: RegExp;
    validator?: (value: unknown, row: TData) => string | null;
  };
}

// Conditional formatting rule
export type ConditionalFormatRule<TData> = {
  columnId: string;
  condition: (value: unknown, row: TData) => boolean;
  style: React.CSSProperties;
};

// Row action definition
export type RowAction<TData> = {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick: (row: TData, index: number) => void;
  variant?: 'default' | 'destructive' | 'outline' | 'ghost';
};

