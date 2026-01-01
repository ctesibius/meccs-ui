import * as React from "react";
import { useState, useEffect, useRef, useMemo, createContext, useContext } from "react";
import { cn } from "@/lib/utils";
import { useScrollSpy } from "@/hooks/use-scroll-spy";

// Indentation constants for nested items
const TREE_INDENT_BASE = 36; // px padding for level 1 children
const TREE_INDENT_INCREMENT = 24; // additional padding per nested level

export interface TOCItem {
  id: string;
  label: string;
  level: number;
  children?: TOCItem[];
}

interface TableOfContentsContextValue {
  activeId: string | null;
  visibleIds: string[];
  onItemClick: (id: string) => void;
  scrollOffset: number;
  smoothScroll: boolean;
  variant: "normal" | "circuit";
}

const TableOfContentsContext = createContext<TableOfContentsContextValue | undefined>(undefined);


interface TableOfContentsProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Manual TOC items array
   */
  items?: TOCItem[];
  /**
   * Auto-detect headings from the page
   */
  autoDetect?: boolean;
  /**
   * CSS selector for headings to detect
   */
  headingSelector?: string;
  /**
   * Controlled active section ID (overrides scroll spy)
   */
  activeId?: string;
  /**
   * Callback when active section changes
   */
  onActiveChange?: (id: string | null) => void;
  /**
   * Offset for scroll positioning (useful for fixed headers)
   */
  scrollOffset?: number;
  /**
   * Enable smooth scrolling
   */
  smoothScroll?: boolean;
  /**
   * Enable automatic scroll spy
   */
  enableScrollSpy?: boolean;
  /**
   * Title to display above TOC
   */
  title?: string;
  /**
   * Visual variant of the TOC
   */
  variant?: "normal" | "circuit";
}

/**
 * Auto-detect headings from the DOM and build TOC structure
 */
function useHeadingDetection(
  enabled: boolean,
  selector: string
): TOCItem[] {
  const [items, setItems] = useState<TOCItem[]>([]);

  useEffect(() => {
    if (!enabled) {
      setItems([]);
      return;
    }

    const headings = Array.from(document.querySelectorAll(selector));

    if (headings.length === 0) {
      setItems([]);
      return;
    }

    // Build hierarchical structure
    const tocItems: TOCItem[] = [];
    const stack: TOCItem[] = [];

    headings.forEach((heading) => {
      const level = parseInt(heading.tagName.charAt(1));
      const text = heading.textContent?.trim() || "";
      let id = heading.id;

      // Generate ID if missing
      if (!id) {
        id = text
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-");
        heading.id = id;
      }

      const item: TOCItem = {
        id,
        label: text,
        level,
      };

      // Find parent in stack
      while (stack.length > 0 && stack[stack.length - 1].level >= level) {
        stack.pop();
      }

      if (stack.length === 0) {
        tocItems.push(item);
      } else {
        const parent = stack[stack.length - 1];
        if (!parent.children) {
          parent.children = [];
        }
        parent.children.push(item);
      }

      stack.push(item);
    });

    setItems(tocItems);
  }, [enabled, selector]);

  return items;
}

const TableOfContents = React.forwardRef<HTMLDivElement, TableOfContentsProps>(
  (
    {
      className,
      items: manualItems,
      autoDetect = false,
      headingSelector = "h1, h2, h3, h4, h5, h6",
      activeId: controlledActiveId,
      onActiveChange,
      scrollOffset = 0,
      smoothScroll = true,
      enableScrollSpy = true,
      title = "On this page",
      variant = "normal",
      ...props
    },
    ref
  ) => {
    const isControlled = controlledActiveId !== undefined;

    // Auto-detect headings if enabled
    const autoDetectedItems = useHeadingDetection(autoDetect, headingSelector);

    // Determine which items to use
    const items = useMemo(() => {
      if (manualItems && manualItems.length > 0) {
        return manualItems;
      }
      if (autoDetect && autoDetectedItems.length > 0) {
        return autoDetectedItems;
      }
      return [];
    }, [manualItems, autoDetectedItems, autoDetect]);

    // Use scroll spy if enabled and not controlled
    const scrollSpy = useScrollSpy({
      selector: headingSelector,
      rootMargin: "-100px 0px -66%",
      threshold: 0,
      offset: scrollOffset,
      enabled: enableScrollSpy && !isControlled && items.length > 0,
    });

    // Determine active ID and visible IDs
    const activeId = isControlled ? controlledActiveId : scrollSpy.activeId;
    const visibleIds = isControlled ? (controlledActiveId ? [controlledActiveId] : []) : scrollSpy.visibleIds;

    // Handle item click
    const handleItemClick = (id: string) => {
      const element = document.getElementById(id);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - scrollOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: smoothScroll ? "smooth" : "auto",
        });

        // Update active state
        if (!isControlled) {
          scrollSpy.setActiveId(id);
        }
        onActiveChange?.(id);
      }
    };

    // Notify parent of active changes
    useEffect(() => {
      if (!isControlled && activeId !== null) {
        onActiveChange?.(activeId);
      }
    }, [activeId, isControlled, onActiveChange]);

    // Flatten items for circuit variant and track active path
    const { flatItems, activePathIds } = useMemo(() => {
      if (variant !== "circuit") return { flatItems: [], activePathIds: new Set<string>() };

      const flat: (TOCItem & { parentId?: string })[] = [];
      const idToParentMap = new Map<string, string>();

      const flatten = (items: TOCItem[], parentId?: string) => {
        items.forEach(item => {
          flat.push({ ...item, parentId });
          if (parentId) idToParentMap.set(item.id, parentId);
          if (item.children) {
            flatten(item.children, item.id);
          }
        });
      };
      flatten(items);

      // Calculate active path
      const activePath = new Set<string>();
      if (activeId) {
        let currentId: string | undefined = activeId;
        while (currentId) {
          activePath.add(currentId);
          currentId = idToParentMap.get(currentId);
        }
      }

      return { flatItems: flat, activePathIds: activePath };
    }, [items, variant, activeId]);

    if (items.length === 0) {
      return null;
    }

    return (
      <TableOfContentsContext.Provider
        value={{
          activeId,
          visibleIds,
          onItemClick: handleItemClick,
          scrollOffset,
          smoothScroll,
          variant,
        }}
      >
        <div
          ref={ref}
          className={cn(
            "relative min-h-0 text-sm",
            "overflow-auto",
            "[scrollbar-width:none]",
            "[mask-image:linear-gradient(to_bottom,transparent,white_16px,white_calc(100%-16px),transparent)]",
            className
          )}
          {...props}
        >
          {title && (
            <div className="px-4 py-2 font-semibold text-foreground sticky top-0 bg-background/80 backdrop-blur-sm z-10 border-b border-border">
              {title}
            </div>
          )}
          <nav className="py-3">
            {variant === "circuit" ? (
              <CircuitTableOfContentsList items={flatItems} activePathIds={activePathIds} visibleIds={visibleIds} />
            ) : (
              <NormalTableOfContentsList items={items} visibleIds={visibleIds} />
            )}
          </nav>
        </div>
      </TableOfContentsContext.Provider>
    );
  }
);
TableOfContents.displayName = "TableOfContents";

// Normal Variant Components (Fumadocs default style)

interface NormalTableOfContentsListProps {
  items: TOCItem[];
  visibleIds?: string[];
}

const NormalTableOfContentsList = React.memo(({ items, visibleIds = [] }: NormalTableOfContentsListProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const context = useContext(TableOfContentsContext);
  const { activeId } = context!;

  // Flatten items for normal variant
  const flatItems = useMemo(() => {
    const flatten = (items: TOCItem[]): TOCItem[] => {
      const result: TOCItem[] = [];
      items.forEach((item) => {
        result.push(item);
        if (item.children) {
          result.push(...flatten(item.children));
        }
      });
      return result;
    };
    return flatten(items);
  }, [items]);

  // Use visibleIds directly for thumb calculation - same source as text highlighting
  // This ensures both thumb and text highlight at exactly the same time
  const activeIds = visibleIds;

  return (
    <>
      <NormalThumb
        containerRef={containerRef}
        activeIds={visibleIds}
      />
      <div
        ref={containerRef}
        className={cn(
          'flex flex-col border-s border-foreground/10',
        )}
      >
        {flatItems.map((item) => (
          <NormalTableOfContentsItem key={item.id} item={item} isVisible={visibleIds.includes(item.id)} />
        ))}
      </div>
    </>
  );
});
NormalTableOfContentsList.displayName = "NormalTableOfContentsList";

interface NormalThumbProps {
  containerRef: React.RefObject<HTMLElement | null>;
  activeIds: string[];
}

const NormalThumb = React.memo(({ containerRef, activeIds }: NormalThumbProps) => {
  const thumbRef = useRef<HTMLDivElement>(null);

  const updateThumb = React.useCallback((top: number, height: number): void => {
    const element = thumbRef.current;
    if (!element) return;
    element.style.setProperty('--normal-top', `${top}px`);
    element.style.setProperty('--normal-height', `${height}px`);
  }, []);

  const calculateThumb = React.useCallback((): void => {
    if (!containerRef.current || activeIds.length === 0) {
      updateThumb(0, 0);
      return;
    }

    const container = containerRef.current;
    if (container.clientHeight === 0) {
      updateThumb(0, 0);
      return;
    }

    let upper = Number.MAX_VALUE;
    let lower = 0;

    for (const id of activeIds) {
      const element = container.querySelector<HTMLElement>(`a[href="#${id}"]`);
      if (!element) continue;

      const styles = getComputedStyle(element);
      upper = Math.min(upper, element.offsetTop + parseFloat(styles.paddingTop));
      lower = Math.max(
        lower,
        element.offsetTop + element.clientHeight - parseFloat(styles.paddingBottom)
      );
    }

    if (upper === Number.MAX_VALUE) {
      updateThumb(0, 0);
    } else {
      updateThumb(upper, lower - upper);
    }
  }, [containerRef, activeIds, updateThumb]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const observer = new ResizeObserver(calculateThumb);
    observer.observe(container);

    calculateThumb();

    return () => {
      observer.disconnect();
    };
  }, [calculateThumb]);

  useEffect(() => {
    calculateThumb();
  }, [activeIds, calculateThumb]);

  return (
    <div
      ref={thumbRef}
      role="none"
      className="absolute top-0 w-px bg-primary transition-[translate,height] ease-linear"
          style={{
        transform: `translateY(var(--normal-top, 0px))`,
        height: 'var(--normal-height, 0px)',
      }}
          />
  );
});
NormalThumb.displayName = "NormalThumb";

interface NormalTableOfContentsItemProps {
  item: TOCItem;
  isVisible?: boolean;
}

const NormalTableOfContentsItem = React.memo(({ item, isVisible = false }: NormalTableOfContentsItemProps) => {
  const context = useContext(TableOfContentsContext);
  const { activeId, onItemClick } = context!;

  // Only highlight if item is actually visible in viewport
  const isActive = isVisible;

  // Padding based on depth (matching fumadocs)
  const paddingLeft = item.level <= 2 ? 12 : item.level === 3 ? 24 : 32;

  return (
      <a
        href={`#${item.id}`}
        onClick={(e) => {
          e.preventDefault();
          onItemClick(item.id);
        }}
      style={{
        paddingInlineStart: `${paddingLeft}px`,
      }}
        className={cn(
        "prose relative py-1.5 text-sm transition-colors wrap-anywhere first:pt-0 last:pb-0",
        "text-muted-foreground hover:text-foreground dark:hover:text-foreground",
        "data-[active=true]:text-primary",
        "no-underline hover:no-underline"
      )}
      data-active={isActive}
      >
        {item.label}
      </a>
  );
});
NormalTableOfContentsItem.displayName = "NormalTableOfContentsItem";


// Circuit Variant Components (Clerk Style)

// Helper functions for depth-based offsets (matching Clerk style)
function getItemOffset(depth: number): number {
  if (depth <= 2) return 14;
  if (depth === 3) return 26;
  return 36;
}

function getLineOffset(depth: number): number {
  return depth >= 3 ? 10 : 0;
}

// Circuit Thumb Component (animated indicator)
interface CircuitThumbProps {
  containerRef: React.RefObject<HTMLElement | null>;
  activeIds: string[];
  className?: string;
        }

const CircuitThumb = React.memo(({ containerRef, activeIds, className }: CircuitThumbProps) => {
  const thumbRef = useRef<HTMLDivElement>(null);
  const [thumbPosition, setThumbPosition] = React.useState<{ top: number; height: number }>({ top: 0, height: 0 });

  const updateThumb = React.useCallback((top: number, height: number): void => {
    setThumbPosition({ top, height });
  }, []);

  const calculateThumb = React.useCallback((): void => {
    if (!containerRef.current || activeIds.length === 0) {
      updateThumb(0, 0);
      return;
    }

    const container = containerRef.current;
    if (container.clientHeight === 0) {
      updateThumb(0, 0);
      return;
    }

    let upper = Number.MAX_VALUE;
    let lower = 0;

    for (const id of activeIds) {
      const element = container.querySelector<HTMLElement>(`a[href="#${id}"]`);
      if (!element) continue;

      const styles = getComputedStyle(element);
      const paddingTop = parseFloat(styles.paddingTop);
      const paddingBottom = parseFloat(styles.paddingBottom);
      const elementTop = element.offsetTop + paddingTop;
      const elementBottom = element.offsetTop + element.clientHeight - paddingBottom;

      upper = Math.min(upper, elementTop);
      lower = Math.max(lower, elementBottom);
    }

    if (upper === Number.MAX_VALUE) {
      updateThumb(0, 0);
      } else {
      updateThumb(upper, lower - upper);
    }
  }, [containerRef, activeIds, updateThumb]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const observer = new ResizeObserver(() => {
      // Use requestAnimationFrame to batch updates
      requestAnimationFrame(() => {
        calculateThumb();
      });
    });
    observer.observe(container);

    // Initial calculation
    requestAnimationFrame(() => {
      calculateThumb();
    });

    return () => {
      observer.disconnect();
    };
  }, [calculateThumb]);

  // Recalculate thumb when activeIds change - update synchronously with text highlighting
  useEffect(() => {
    // Calculate immediately (no RAF delay) to stay in sync with text highlighting
    // Use RAF only for DOM measurements to ensure layout is ready
    requestAnimationFrame(() => {
      calculateThumb();
    });
  }, [activeIds, calculateThumb]);

  return (
    <div
      ref={thumbRef}
      role="none"
      className={cn(
        "absolute w-full bg-primary transition-[top,height] ease-linear",
        className
      )}
      style={{
        top: `${thumbPosition.top}px`,
        height: `${thumbPosition.height}px`,
      }}
    />
  );
});
CircuitThumb.displayName = "CircuitThumb";

interface CircuitTableOfContentsListProps {
  items: (TOCItem & { parentId?: string })[];
  activePathIds: Set<string>;
  visibleIds?: string[];
            }

const CircuitTableOfContentsList = React.memo(({ items, activePathIds, visibleIds = [] }: CircuitTableOfContentsListProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const context = useContext(TableOfContentsContext);
  const { activeId } = context!;

  const [svg, setSvg] = useState<{
    path: string;
    width: number;
    height: number;
  }>();

  // Use visibleIds directly for thumb calculation - same source as text highlighting
  // This ensures both thumb and text highlight at exactly the same time
  const activeIds = visibleIds;

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    function onResize(): void {
      // Defensive check for container dimensions
      if (container.clientHeight === 0 || container.clientWidth === 0) return;

      // Use requestAnimationFrame to ensure DOM is ready
      requestAnimationFrame(() => {
        // Double-check dimensions after RAF
        if (container.clientHeight === 0 || container.clientWidth === 0) return;

        let w = 0;
        let h = 0;
        const d: string[] = [];

        for (let i = 0; i < items.length; i++) {
          const element: HTMLElement | null = container.querySelector(
            `a[href="#${items[i].id}"]`
          );
          if (!element) continue;

          const styles = getComputedStyle(element);
          const offset = getLineOffset(items[i].level) + 1;
          const top = element.offsetTop + parseFloat(styles.paddingTop);
          const bottom =
            element.offsetTop +
            element.clientHeight -
            parseFloat(styles.paddingBottom);

          w = Math.max(offset, w);
          h = Math.max(h, bottom);

          // Create continuous path: move to top, line to bottom
          d.push(`${i === 0 ? 'M' : 'L'}${offset} ${top}`);
          d.push(`L${offset} ${bottom}`);
        }

        setSvg({
          path: d.join(' '),
          width: w + 1,
          height: h,
        });
      });
    }

    const observer = new ResizeObserver(onResize);

    // Add small delay for initial render to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      onResize();
    }, 50);

    observer.observe(container);
    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [items]);

  return (
    <>
      {svg && (
        <>
          {/* Base line structure (always visible) */}
      <svg
            className="absolute start-0 top-0 rtl:-scale-x-100 pointer-events-none"
            width={svg.width}
            height={svg.height}
            style={{
              zIndex: 0,
              color: 'color-mix(in oklch, var(--foreground) 15%, transparent)'
            }}
        aria-hidden="true"
      >
        <path
              d={svg.path}
              stroke="currentColor"
              strokeWidth="1"
          fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {/* Thumb indicator (masked by path) */}
          <div
            className="absolute start-0 top-0 rtl:-scale-x-100"
            style={{
              width: svg.width,
              height: svg.height,
              maskImage: `url("data:image/svg+xml,${
                encodeURIComponent(
                  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svg.width} ${svg.height}"><path d="${svg.path}" stroke="black" stroke-width="1" fill="none" /></svg>`
                )
              }")`,
              zIndex: 1,
            }}
          >
            <CircuitThumb
              containerRef={containerRef}
              activeIds={visibleIds}
            />
      </div>
        </>
      )}
      <div ref={containerRef} className="flex flex-col">
        {items.map((item, i) => (
          <CircuitTableOfContentsItem
            key={item.id}
            item={item}
            upper={items[i - 1]?.level}
            lower={items[i + 1]?.level}
            isVisible={visibleIds.includes(item.id)}
        />
        ))}
      </div>
    </>
  );
});
CircuitTableOfContentsList.displayName = "CircuitTableOfContentsList";

interface CircuitTableOfContentsItemProps {
  item: TOCItem;
  upper?: number;
  lower?: number;
  isVisible?: boolean;
}

const CircuitTableOfContentsItem = React.memo(({ item, upper = item.level, lower = item.level, isVisible = false }: CircuitTableOfContentsItemProps) => {
  const context = useContext(TableOfContentsContext);
  const { activeId, onItemClick } = context!;

  // Only highlight if item is actually visible in viewport
  const isActive = isVisible;
  const offset = getLineOffset(item.level);
  const upperOffset = getLineOffset(upper);
  const lowerOffset = getLineOffset(lower);

  return (
      <a
        href={`#${item.id}`}
        onClick={(e) => {
          e.preventDefault();
          onItemClick(item.id);
        }}
      style={{
        paddingInlineStart: getItemOffset(item.level),
        }}
        className={cn(
        "prose relative py-1.5 text-sm transition-colors wrap-anywhere first:pt-0 last:pb-0",
        "text-muted-foreground",
        "hover:text-foreground dark:hover:text-foreground",
        "data-[active=true]:text-primary",
        "no-underline hover:no-underline"
        )}
      data-active={isActive}
      >
      {/* Horizontal connector when depth changes */}
      {offset !== upperOffset && (
        <svg
        xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          className="absolute -top-1.5 start-0 size-4 rtl:-scale-x-100"
        >
          <line
            x1={upperOffset}
            y1="0"
            x2={offset}
            y2="12"
            className="stroke-foreground/10"
          strokeWidth="1"
        />
      </svg>
      )}
      {/* Vertical line indicator - individual item line (backup, main line is in SVG) */}
      <div
        className={cn(
          'absolute inset-y-0 w-px',
          offset !== upperOffset && 'top-1.5',
          offset !== lowerOffset && 'bottom-1.5',
        )}
        style={{
          insetInlineStart: `${offset}px`,
          backgroundColor: 'color-mix(in oklch, var(--foreground) 15%, transparent)',
        }}
      />
      {item.label}
    </a>
  );
});
CircuitTableOfContentsItem.displayName = "CircuitTableOfContentsItem";


export { TableOfContents };

