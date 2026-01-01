import * as React from "react";
import { cn } from "@/lib/utils";

interface AlignmentDebuggerProps {
  enabled?: boolean;
  className?: string;
}

/**
 * AlignmentDebugger - Visual debugging tool for checking element alignment
 *
 * Shows vertical guide lines to help visualize alignment between elements.
 * Only renders in development mode.
 *
 * @example
 * ```tsx
 * <AlignmentDebugger enabled={showDebug} />
 * ```
 */
export const AlignmentDebugger: React.FC<AlignmentDebuggerProps> = ({
  enabled = false,
  className
}) => {
  const [isDev] = React.useState(() => {
    if (typeof window === "undefined") return false;
    return process.env.NODE_ENV === "development" ||
           window.location.hostname === "localhost" ||
           window.location.hostname === "127.0.0.1";
  });

  if (!isDev || !enabled) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 pointer-events-none z-[9999]",
        className
      )}
      aria-hidden="true"
    >
      {/* Vertical center line */}
      <div className="absolute inset-y-0 left-1/2 w-px bg-red-500/50 -translate-x-1/2" />

      {/* Sidebar width guides */}
      <div className="absolute inset-y-0 left-[var(--sidebar-width-icon,3rem)] w-px bg-blue-500/30" />
      <div className="absolute inset-y-0 left-[calc(var(--sidebar-width-icon,3rem)/2)] w-px bg-green-500/30" />

      {/* Grid overlay for precise measurement */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 47px,
              rgba(0, 0, 0, 0.1) 47px,
              rgba(0, 0, 0, 0.1) 48px
            )
          `,
        }}
      />
    </div>
  );
};

AlignmentDebugger.displayName = "AlignmentDebugger";

