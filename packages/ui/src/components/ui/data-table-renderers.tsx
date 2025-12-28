/**
 * Data Table Cell Renderers
 * Built-in renderers for DataTableAdvanced
 */

import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { ColumnDef } from '@tanstack/react-table';

export interface RendererProps<TData, TValue> {
  value: TValue;
  row: TData;
  column: ColumnDef<TData, TValue>;
}

/**
 * Badge renderer
 */
export function BadgeRenderer<TData, TValue>({ value }: RendererProps<TData, TValue>) {
  const stringValue = String(value ?? '');
  const variant = stringValue.toLowerCase() === 'active' || stringValue.toLowerCase() === 'success'
    ? 'default'
    : stringValue.toLowerCase() === 'error' || stringValue.toLowerCase() === 'failed'
    ? 'destructive'
    : 'outline';

  return <Badge variant={variant}>{stringValue}</Badge>;
}

/**
 * Progress bar renderer
 */
export function ProgressRenderer<TData, TValue>({ value }: RendererProps<TData, TValue>) {
  const numValue = typeof value === 'number' ? value : parseFloat(String(value ?? 0));
  const clampedValue = Math.min(Math.max(numValue, 0), 100);

  return (
    <div className="w-full max-w-[200px]">
      <Progress value={clampedValue} className="h-2" />
      <span className="text-xs text-muted-foreground mt-1">{clampedValue}%</span>
    </div>
  );
}

/**
 * Avatar renderer
 */
export function AvatarRenderer<TData, TValue>({ value }: RendererProps<TData, TValue>) {
  const stringValue = String(value ?? '');
  const initials = stringValue
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <Avatar className="h-8 w-8">
      <AvatarImage src={typeof value === 'string' && value.startsWith('http') ? value : undefined} />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}

/**
 * Link renderer
 */
export function LinkRenderer<TData, TValue>({ value }: RendererProps<TData, TValue>) {
  const stringValue = String(value ?? '');
  const href = stringValue.startsWith('http') ? stringValue : `https://${stringValue}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary hover:underline"
    >
      {stringValue}
    </a>
  );
}

/**
 * Renderer registry
 */
export const rendererRegistry = {
  badge: BadgeRenderer,
  progress: ProgressRenderer,
  avatar: AvatarRenderer,
  link: LinkRenderer,
} as const;

export type RendererType = keyof typeof rendererRegistry;

/**
 * Get renderer component
 */
export function getRenderer<TData, TValue>(
  renderer: RendererType | ((props: RendererProps<TData, TValue>) => React.ReactNode),
  props: RendererProps<TData, TValue>
): React.ReactNode {
  if (typeof renderer === 'function') {
    return renderer(props);
  }

  const RendererComponent = rendererRegistry[renderer];
  if (!RendererComponent) {
    return String(props.value ?? '');
  }

  return <RendererComponent {...props} />;
}

