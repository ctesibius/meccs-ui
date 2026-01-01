'use client';

import * as React from 'react';
import { File as FileIcon, Folder, FolderOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './collapsible';

export interface FilesProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Visual variant of the files component
   * @default "default"
   */
  variant?: 'default' | 'minimal' | 'bordered' | 'flat';
}

export function Files({
  className,
  variant = 'default',
  children,
  ...props
}: FilesProps): React.ReactElement {
  return (
    <div
      className={cn(
        'not-prose rounded-md p-2',
        variant === 'default' && 'border border-border bg-card',
        variant === 'minimal' && 'bg-transparent',
        variant === 'bordered' && 'border-2 border-border bg-card',
        variant === 'flat' && 'bg-muted',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface FileProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  icon?: React.ReactNode;
  /**
   * Visual variant of the file item
   * @default "default"
   */
  variant?: 'default' | 'minimal' | 'bordered' | 'flat';
}

export function File({
  name,
  icon = <FileIcon className="size-4" />,
  variant = 'default',
  className,
  ...rest
}: FileProps): React.ReactElement {
  return (
    <div
      className={cn(
        'flex flex-row items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors',
        '[&_svg]:size-4',
        variant === 'default' && 'hover:bg-muted hover:text-foreground',
        variant === 'minimal' && 'hover:text-foreground',
        variant === 'bordered' && 'border border-border hover:border-primary hover:bg-muted',
        variant === 'flat' && 'hover:bg-background',
        className
      )}
      {...rest}
    >
      {icon}
      {name}
    </div>
  );
}

export interface FolderProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  disabled?: boolean;
  /**
   * Open folder by default
   *
   * @defaultValue false
   */
  defaultOpen?: boolean;
  /**
   * Visual variant of the folder item
   * @default "default"
   */
  variant?: 'default' | 'minimal' | 'bordered' | 'flat';
}

export function Folder({
  name,
  defaultOpen = false,
  variant = 'default',
  ...props
}: FolderProps): React.ReactElement {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <Collapsible open={open} onOpenChange={setOpen} {...props}>
      <CollapsibleTrigger
        className={cn(
          'flex flex-row items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors w-full',
          '[&_svg]:size-4',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variant === 'default' && 'hover:bg-muted hover:text-foreground',
          variant === 'minimal' && 'hover:text-foreground',
          variant === 'bordered' && 'border border-border hover:border-primary hover:bg-muted',
          variant === 'flat' && 'hover:bg-background'
        )}
        disabled={props.disabled}
      >
        {open ? <FolderOpen className="size-4" /> : <Folder className="size-4" />}
        {name}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="ms-2 flex flex-col border-l border-border ps-2">
          {props.children}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

