import * as React from "react";

/**
 * Grouping options for KanbanBlock
 */
export type GroupingOption =
  | { type: "status"; field: string }
  | { type: "user"; field: string }
  | { type: "field"; field: string }
  | { type: "custom"; fn: (item: any) => string };

/**
 * Column configuration for KanbanBlock
 */
export interface KanbanColumn {
  id: string;
  title: string;
  value: string; // Value to match against grouping
  color?: {
    header?: string;
    background?: string;
    text?: string;
  };
  metadata?: Record<string, any>;
}

/**
 * Main props for KanbanBlock component
 */
export interface KanbanBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Array of items to display in the Kanban board
   */
  items: any[];

  /**
   * Render function for each card
   * @param item - The item data
   * @param columnId - The ID of the column this card belongs to
   * @returns React node to render as the card
   */
  renderCard: (item: any, columnId: string) => React.ReactNode;

  /**
   * Pre-defined columns. If not provided and autoGenerateColumns is false,
   * columns will be generated from grouping option.
   */
  columns?: KanbanColumn[];

  /**
   * How to group items into columns
   */
  grouping?: GroupingOption;

  /**
   * Automatically generate columns from unique values in the data
   * @default false
   */
  autoGenerateColumns?: boolean;

  /**
   * Column header colors mapped by column ID
   */
  columnColors?: Record<string, string>;

  /**
   * Callback when an item is moved between columns
   */
  onItemMove?: (item: any, fromColumn: string, toColumn: string) => void;
  /**
   * Callback when an item is reordered within the same column
   * @param item - The item that was moved
   * @param newIndex - The new index position in the column
   * @param columnId - The ID of the column
   * @param newOrder - Array of item IDs in their new order
   */
  onItemReorder?: (item: any, newIndex: number, columnId: string, newOrder: string[]) => void;

  /**
   * Callback when an item is clicked
   */
  onItemClick?: (item: any) => void;

  /**
   * Callback when a new column should be added
   */
  onColumnAdd?: () => void;

  /**
   * Callback when a column is updated
   */
  onColumnUpdate?: (column: KanbanColumn) => void;

  /**
   * Callback when a column is deleted
   */
  onColumnDelete?: (columnId: string) => void;

  /**
   * Enable drag and drop functionality
   * @default true
   */
  enableDragDrop?: boolean;

  /**
   * Enable reordering items within the same column
   * When false, items can still be moved between columns but not reordered within columns
   * @default true
   */
  enableReorderWithinColumn?: boolean;

  /**
   * Enable column reordering via drag and drop
   * @default false
   */
  enableColumnReorder?: boolean;

  /**
   * Width of each column
   * @default "320px"
   */
  columnWidth?: number | string;

  /**
   * Maximum height of the Kanban board
   */
  maxHeight?: number | string;
}

