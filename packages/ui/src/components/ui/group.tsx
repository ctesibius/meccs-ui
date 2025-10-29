import * as React from "react";
import { cn } from "@/lib/utils";

// Group Root Component
function Group({
  className,
  children,
  ...props
}: {
  className?: string
  children: React.ReactNode
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="group"
      className={cn(
        "flex w-fit [--clip-end:-1rem] [--clip-start:-1rem] *:pointer-coarse:after:min-w-auto",
        className
      )}
      role="group"
      {...props}
    >
      {children}
    </div>
  )
}

// Group Item Component
function GroupItem({
  className,
  children,
  ...props
}: {
  className?: string
  children: React.ReactNode
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="group-item"
      className={cn(
        "relative flex items-center [--clip-end:0rem] [--clip-start:0rem] [clip-path:inset(0_var(--clip-end)_0_var(--clip-start))]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// Group Separator Component
function GroupSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="group-separator"
      className={cn(
        "h-full w-px bg-border",
        className
      )}
      {...props}
    />
  )
}

export { Group, GroupItem, GroupSeparator };
