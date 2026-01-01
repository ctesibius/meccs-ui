import * as React from "react";
import { cn } from "@/lib/utils";

interface ElementAlignmentDebuggerProps {
  enabled?: boolean;
  targetSelector?: string;
  className?: string;
  showLabels?: boolean;
  showCenterLines?: boolean;
}

/**
 * ElementAlignmentDebugger - Visual debugging tool for specific elements
 *
 * Highlights and shows alignment guides for specific elements.
 * Useful for debugging radio group items and theme toggle alignment.
 *
 * @example
 * ```tsx
 * <ElementAlignmentDebugger
 *   enabled={showDebug}
 *   targetSelector="[data-sidebar='menu-button'], [data-theme-toggle]"
 * />
 * ```
 */
export const ElementAlignmentDebugger: React.FC<ElementAlignmentDebuggerProps> = ({
  enabled = false,
  targetSelector = "[data-sidebar='menu-button'], button[aria-label*='theme'], [data-sidebar='menu-item'] > label, [data-sidebar='menu-item'] button, [data-sidebar='menu-item'] label",
  className,
  showLabels = true,
  showCenterLines = true,
}) => {
  const [isDev] = React.useState(() => {
    if (typeof window === "undefined") return false;
    return process.env.NODE_ENV === "development" ||
           window.location.hostname === "localhost" ||
           window.location.hostname === "127.0.0.1";
  });

  const [elements, setElements] = React.useState<HTMLElement[]>([]);
  const [centerLines, setCenterLines] = React.useState<Array<{ left: number; top: number; height: number; label: string }>>([]);

  React.useEffect(() => {
    if (!isDev || !enabled) {
      setElements([]);
      setCenterLines([]);
      return;
    }

    const findElements = () => {
      const found = Array.from(document.querySelectorAll<HTMLElement>(targetSelector));
      setElements(found);

      // Calculate center lines for each element
      const lines = found.map((el, index) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        return {
          left: centerX,
          top: rect.top,
          height: rect.height,
          label: el.getAttribute('aria-label') || el.textContent?.slice(0, 20) || `Element ${index + 1}`,
        };
      });
      setCenterLines(lines);
    };

    // Initial find
    findElements();

    // Watch for changes
    const observer = new MutationObserver(findElements);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style'],
    });

    // Also watch for resize
    window.addEventListener('resize', findElements);
    window.addEventListener('scroll', findElements, true);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', findElements);
      window.removeEventListener('scroll', findElements, true);
    };
  }, [isDev, enabled, targetSelector]);

  if (!isDev || !enabled) return null;

  return (
    <>
      {/* Highlight elements */}
      {elements.map((el, index) => {
        const rect = el.getBoundingClientRect();
        return (
          <div
            key={`highlight-${index}`}
            className="fixed pointer-events-none z-[9998] border-2 border-yellow-500/50 bg-yellow-500/10"
            style={{
              left: `${rect.left}px`,
              top: `${rect.top}px`,
              width: `${rect.width}px`,
              height: `${rect.height}px`,
            }}
          />
        );
      })}

      {/* Center lines */}
      {showCenterLines && centerLines.map((line, index) => (
        <div
          key={`center-line-${index}`}
          className="fixed pointer-events-none z-[9999]"
          style={{
            left: `${line.left}px`,
            top: `${line.top}px`,
            height: `${line.height}px`,
          }}
        >
          {/* Vertical center line */}
          <div className="absolute inset-y-0 left-1/2 w-0.5 bg-red-500 -translate-x-1/2" />

          {/* Label */}
          {showLabels && (
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs px-1 py-0.5 rounded whitespace-nowrap z-10">
              {line.label}
            </div>
          )}

          {/* Center point */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </div>
      ))}

      {/* Sidebar center reference line */}
      <div className="fixed inset-y-0 pointer-events-none z-[9997]">
        <div
          className="absolute top-0 bottom-0 w-px bg-blue-500/50"
          style={{
            left: `calc(var(--sidebar-width-icon, 3rem) / 2)`,
          }}
        />
        <div
          className="absolute top-0 bottom-0 w-px bg-green-500/50"
          style={{
            left: `var(--sidebar-width-icon, 3rem)`,
          }}
        />
      </div>
    </>
  );
};

ElementAlignmentDebugger.displayName = "ElementAlignmentDebugger";

