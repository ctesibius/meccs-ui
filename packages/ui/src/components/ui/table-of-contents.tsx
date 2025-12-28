import * as React from "react";
import { useState, useEffect, useRef, useMemo, createContext, useContext } from "react";
import { cn } from "@/lib/utils";
import { useScrollSpy } from "@/hooks/use-scroll-spy";

// Tree indentation constants (matching Accordion)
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
  onItemClick: (id: string) => void;
  scrollOffset: number;
  smoothScroll: boolean;
  variant: "default" | "circuit" | "progress";
}

const TableOfContentsContext = createContext<TableOfContentsContextValue | undefined>(undefined);

interface TreeItemContextValue {
  level: number;
}

const TreeItemContext = createContext<TreeItemContextValue | undefined>(undefined);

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
  variant?: "default" | "circuit" | "progress";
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
      variant = "default",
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

    // Determine active ID
    const activeId = isControlled ? controlledActiveId : scrollSpy.activeId;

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
          onItemClick: handleItemClick,
          scrollOffset,
          smoothScroll,
          variant,
        }}
      >
        <div
          ref={ref}
          className={cn(
            "relative min-h-0 text-sm overflow-auto",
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
              <CircuitTableOfContentsList items={flatItems} activePathIds={activePathIds} />
            ) : variant === "progress" ? (
              <ProgressTableOfContentsList items={items} />
            ) : (
              <TableOfContentsList items={items} level={0} />
            )}
          </nav>
        </div>
      </TableOfContentsContext.Provider>
    );
  }
);
TableOfContents.displayName = "TableOfContents";

interface TableOfContentsListProps {
  items: TOCItem[];
  level: number;
}

const TableOfContentsList = React.memo(({ items, level }: TableOfContentsListProps) => {
  return (
    <TreeItemContext.Provider value={{ level }}>
      <ul className={cn(level === 0 ? "space-y-1" : "space-y-0.5")}>
        {items.map((item) => (
          <TableOfContentsItem key={item.id} item={item} />
        ))}
      </ul>
    </TreeItemContext.Provider>
  );
});
TableOfContentsList.displayName = "TableOfContentsList";

// Circuit Variant Components

interface CircuitTableOfContentsListProps {
  items: (TOCItem & { parentId?: string })[];
  activePathIds: Set<string>;
}

const CircuitTableOfContentsList = React.memo(({ items, activePathIds }: CircuitTableOfContentsListProps) => {
  return (
    <div className="flex flex-col">
      {items.map((item, index) => {
        const prevItem = items[index - 1];
        const prevLevel = prevItem ? prevItem.level : item.level;

        return (
          <CircuitTableOfContentsItem
            key={item.id}
            item={item}
            prevLevel={prevLevel}
            isOnActivePath={activePathIds.has(item.id)}
          />
        );
      })}
    </div>
  );
});
CircuitTableOfContentsList.displayName = "CircuitTableOfContentsList";

interface CircuitTableOfContentsItemProps {
  item: TOCItem;
  prevLevel: number;
  isOnActivePath: boolean;
}

const CircuitTableOfContentsItem = React.memo(({ item, prevLevel, isOnActivePath }: CircuitTableOfContentsItemProps) => {
  const context = useContext(TableOfContentsContext);
  const { activeId, onItemClick } = context!;

  const isActive = activeId === item.id;

  // Indentation logic
  const basePadding = 16;
  const levelIndent = 16;
  const paddingLeft = basePadding + (item.level - 1) * levelIndent;

  // Calculate path
  const levelDiff = prevLevel - item.level; // 0: same, -1: increase (deeper), +1: decrease (shallower)

  // Construct SVG Path
  // We draw relative to the current item's vertical line position (X = 0 in SVG)
  // If level increased (diff < 0): Previous line was at X - 16. Start at -16, go to 0.
  // If level decreased (diff > 0): Previous line was at X + 16. Start at 16, go to 0.

  let d = "";
  if (levelDiff === 0) {
    // Same level: vertical line
    d = "M 0 0 V 100%";
  } else if (levelDiff < 0) {
    // Level Increase (Deeper)
    // Start from left (-16), go to 0
    // Use a curve or diagonal
    d = "M -16 0 L 0 16 V 100%";
  } else {
    // Level Decrease (Shallower)
    // Start from right (+16 * diff), go to 0
    const startX = levelDiff * 16;
    // For large jumps, we might want a steeper angle or just diagonal
    d = `M ${startX} 0 L 0 ${Math.min(startX, 16)} V 100%`;
  }

  // Handle first item (no prev line coming in)
  // If it's the very first item, we might want to just start at 0
  // But prevLevel is passed as item.level for first item, so levelDiff is 0. Correct.

  return (
    <a
      href={`#${item.id}`}
      onClick={(e) => {
        e.preventDefault();
        onItemClick(item.id);
      }}
      className={cn(
        "relative py-1.5 text-sm transition-colors [overflow-wrap:anywhere] first:pt-0 last:pb-0 block group",
        isActive ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
      )}
      style={{ paddingInlineStart: `${paddingLeft}px` }}
      data-active={isActive}
    >
      {/* Circuit Trace SVG */}
      <div
        className="absolute left-0 top-0 bottom-0 pointer-events-none"
        style={{ width: `${paddingLeft}px` }}
        aria-hidden="true"
      >
        <svg
          width="100%"
          height="100%"
          className="absolute inset-0 overflow-visible"
          preserveAspectRatio="none"
        >
          <path
            d={d}
            fill="none"
            className={cn(
              "transition-colors duration-300",
              isOnActivePath
                ? "stroke-primary"
                : "stroke-border/50"
            )}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            // Transform to align with the current level's vertical line
            transform={`translate(${paddingLeft - 10}, 0)`}
            style={{ stroke: isOnActivePath ? undefined : 'hsl(var(--border))' }}
          />
        </svg>
      </div>

      {/* Solid Active Bar (The requested "futuristic bar") */}
      {isActive && (
        <div
          className="absolute inset-y-0 w-[2px] bg-primary"
          style={{ left: `${paddingLeft - 10}px` }}
        />
      )}

      {item.label}
    </a>
  );
});
CircuitTableOfContentsItem.displayName = "CircuitTableOfContentsItem";

// Progress Variant Components (Hakim's Progress Nav Concept)

interface ProgressTableOfContentsListProps {
  items: TOCItem[];
}

const ProgressTableOfContentsList = React.memo(({ items }: ProgressTableOfContentsListProps) => {
  const navRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const itemRefs = useRef<Map<string, { listItem: HTMLLIElement; anchor: HTMLAnchorElement }>>(new Map());
  const pathDataRef = useRef<Map<string, { start: number; end: number }>>(new Map());
  const [refsReady, setRefsReady] = useState(false);
  const context = useContext(TableOfContentsContext);

  // Flatten items for rendering (only top-level items for path drawing)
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

  // Draw SVG path connecting all items
  const drawPath = React.useCallback(() => {
    if (!pathRef.current || !navRef.current) return;

    const path: string[] = [];
    let pathIndent: number | undefined;
    pathDataRef.current.clear();

    flatItems.forEach((item, i) => {
      const itemData = itemRefs.current.get(item.id);
      if (!itemData || !itemData.anchor || !itemData.listItem) return;

      // Get position relative to nav container using offsetLeft/offsetTop
      // These are relative to offsetParent, which should be the nav element
      let x = itemData.anchor.offsetLeft - 5;
      let y = itemData.anchor.offsetTop;
      const height = itemData.anchor.offsetHeight;

      // If offsetParent is not nav, calculate relative position
      if (itemData.anchor.offsetParent !== navRef.current) {
        const navRect = navRef.current!.getBoundingClientRect();
        const anchorRect = itemData.anchor.getBoundingClientRect();
        x = anchorRect.left - navRect.left - 5;
        y = anchorRect.top - navRect.top;
      }

      if (i === 0) {
        // First item: start path at top of anchor
        path.push('M', x.toString(), y.toString());
        // Add vertical line down
        path.push('L', x.toString(), (y + height).toString());
        // Set initial path data
        if (pathRef.current) {
          pathRef.current.setAttribute('d', path.join(' '));
          const length = pathRef.current.getTotalLength();
          pathDataRef.current.set(item.id, { start: 0, end: length });
        }
      } else {
        // Connect from previous item's bottom to current item's top
        if (pathIndent !== undefined && pathIndent !== x) {
          // Horizontal line if x position changed
          path.push('L', pathIndent.toString(), y.toString());
        }
        // Line to current item's top
        path.push('L', x.toString(), y.toString());

        // Update path to get length at start of this item
        if (pathRef.current) {
          pathRef.current.setAttribute('d', path.join(' '));
          const startLength = pathRef.current.getTotalLength();
          pathDataRef.current.set(item.id, { start: startLength, end: startLength });
        }

        // Add vertical line down
        path.push('L', x.toString(), (y + height).toString());

        // Update path to get final length
        if (pathRef.current) {
          pathRef.current.setAttribute('d', path.join(' '));
          const endLength = pathRef.current.getTotalLength();
          const prevData = pathDataRef.current.get(item.id);
          if (prevData) {
            pathDataRef.current.set(item.id, { start: prevData.start, end: endLength });
          }
        }
      }

      pathIndent = x;
    });
  }, [flatItems]);

  // Sync path visibility based on active items
  const syncPath = React.useCallback(() => {
    if (!pathRef.current) return;

    const pathLength = pathRef.current.getTotalLength();
    if (pathLength === 0) {
      // Path not drawn yet, skip
      return;
    }

    const visibleItems = flatItems.filter((item) => {
      const itemData = itemRefs.current.get(item.id);
      return itemData?.listItem.classList.contains('visible');
    });

    if (visibleItems.length === 0) {
      pathRef.current.style.setProperty('opacity', '0');
      return;
    }

    let pathStart = pathLength;
    let pathEnd = 0;

    visibleItems.forEach((item) => {
      const data = pathDataRef.current.get(item.id);
      if (data) {
        pathStart = Math.min(data.start, pathStart);
        pathEnd = Math.max(data.end, pathEnd);
      }
    });

    if (pathStart < pathEnd && pathLength > 0) {
      // stroke-dasharray with 4 values: dash gap dash gap (repeating)
      // We want: 1px dash, gap to start, visible segment, gap to end
      // This creates the effect where only the visible portion is shown
      const visibleLength = pathEnd - pathStart;
      const remainingGap = Math.max(0, pathLength - pathEnd);
      const dashArray = `1 ${pathStart} ${visibleLength} ${remainingGap}`;

      pathRef.current.style.setProperty('stroke-dashoffset', '0');
      pathRef.current.style.setProperty('stroke-dasharray', dashArray);
      pathRef.current.style.setProperty('opacity', '1');
      pathRef.current.style.setProperty('stroke', 'hsl(var(--primary))');
    } else {
      pathRef.current.style.setProperty('opacity', '0');
    }
  }, [flatItems]);

  // Set up IntersectionObserver
  useEffect(() => {
    if (flatItems.length === 0 || !refsReady) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let hasChanges = false;
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('id');
          if (!id) return;

          const itemData = itemRefs.current.get(id);
          if (!itemData) return;

          const wasVisible = itemData.listItem.classList.contains('visible');
          if (entry.isIntersecting) {
            if (!wasVisible) {
              itemData.listItem.classList.add('visible');
              hasChanges = true;
            }
          } else {
            if (wasVisible) {
              itemData.listItem.classList.remove('visible');
              hasChanges = true;
            }
          }
        });

        if (hasChanges) {
          requestAnimationFrame(() => {
            syncPath();
          });
        }
      },
      {
        rootMargin: '-100px 0px -66%',
        threshold: 0,
      }
    );

    // Observe all sections
    flatItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    // Initial sync after observer is set up
    const initTimer = setTimeout(() => {
      syncPath();
    }, 200);

    return () => {
      observer.disconnect();
      clearTimeout(initTimer);
    };
  }, [flatItems, syncPath, refsReady]);

  // Handle ref callback
  const handleItemRef = React.useCallback((id: string, listItem: HTMLLIElement | null, anchor: HTMLAnchorElement | null) => {
    if (listItem && anchor) {
      itemRefs.current.set(id, { listItem, anchor });
    } else {
      itemRefs.current.delete(id);
    }

    // Check if all refs are ready
    if (itemRefs.current.size === flatItems.length && flatItems.length > 0) {
      setRefsReady(true);
    }
  }, [flatItems.length]);

  // Draw path when refs are ready
  useEffect(() => {
    if (!refsReady || flatItems.length === 0) return;

    // Use multiple attempts to ensure DOM is ready
    const drawAttempt = () => {
      if (itemRefs.current.size === flatItems.length && pathRef.current) {
        drawPath();
        // Verify path was drawn
        const pathLength = pathRef.current.getTotalLength();
        if (pathLength > 0) {
          // Sync path after drawing with a small delay
          requestAnimationFrame(() => {
            setTimeout(() => {
              syncPath();
            }, 100);
          });
        }
      }
    };

    // Try immediately
    drawAttempt();

    // Also try after delays to ensure DOM is ready
    const timer1 = setTimeout(drawAttempt, 100);
    const timer2 = setTimeout(drawAttempt, 300);
    const rafId = requestAnimationFrame(drawAttempt);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      cancelAnimationFrame(rafId);
    };
  }, [refsReady, drawPath, syncPath, flatItems.length]);

  // Update path on resize
  useEffect(() => {
    const handleResize = () => {
      drawPath();
      syncPath();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawPath, syncPath]);

  return (
    <nav ref={navRef} className="relative">
      <ul className="list-none pl-[10px] m-0">
        {items.map((item) => (
          <ProgressTableOfContentsItem
            key={item.id}
            item={item}
            onRef={handleItemRef}
          />
        ))}
      </ul>
      <svg
        className="absolute left-0 top-0 w-full h-full pointer-events-none z-0"
        style={{ overflow: 'visible' }}
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          className="transition-all duration-300 ease-in-out"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            opacity: 0,
            stroke: 'hsl(var(--primary))',
            strokeDasharray: '0 0 0 1000',
            vectorEffect: 'non-scaling-stroke'
          }}
        />
      </svg>
    </nav>
  );
});
ProgressTableOfContentsList.displayName = "ProgressTableOfContentsList";

interface ProgressTableOfContentsItemProps {
  item: TOCItem;
  onRef?: (id: string, listItem: HTMLLIElement | null, anchor: HTMLAnchorElement | null) => void;
}

const ProgressTableOfContentsItem = React.memo(({ item, onRef }: ProgressTableOfContentsItemProps) => {
  const listItemRef = useRef<HTMLLIElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const context = useContext(TableOfContentsContext);
  const { activeId, onItemClick } = context!;

  useEffect(() => {
    if (onRef) {
      onRef(item.id, listItemRef.current, anchorRef.current);
    }
  }, [item.id, onRef]);

  const isActive = activeId === item.id;
  const paddingLeft = item.level > 1 ? `${30 * (item.level - 1)}px` : '0';

  return (
    <li ref={listItemRef} className="leading-[2]">
      <a
        ref={anchorRef}
        href={`#${item.id}`}
        onClick={(e) => {
          e.preventDefault();
          onItemClick(item.id);
        }}
        className={cn(
          "inline-block transition-all duration-300 ease-in-out",
          "text-muted-foreground no-underline",
          "hover:text-foreground",
          isActive && "text-foreground translate-x-[5px]"
        )}
        style={{ paddingLeft }}
      >
        {item.label}
      </a>
      {item.children && (
        <ul className="pl-[30px] list-none m-0">
          {item.children.map((child) => (
            <ProgressTableOfContentsItem
              key={child.id}
              item={child}
              onRef={onRef}
            />
          ))}
        </ul>
      )}
    </li>
  );
});
ProgressTableOfContentsItem.displayName = "ProgressTableOfContentsItem";

interface TableOfContentsItemProps {
  item: TOCItem;
}

const TableOfContentsItem = React.memo(({ item }: TableOfContentsItemProps) => {
  const context = useContext(TableOfContentsContext);
  const treeContext = useContext(TreeItemContext);
  const itemRef = useRef<HTMLLIElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  if (!context) {
    throw new Error("TableOfContentsItem must be used within TableOfContents");
  }

  const { activeId, onItemClick, variant } = context;
  const currentLevel = treeContext?.level || 0;
  const isNested = currentLevel > 0;
  const isActive = activeId === item.id;
  const hasActiveChild = item.children?.some(child => {
    const checkChildren = (children: TOCItem[]): boolean => {
      return children.some(c => c.id === activeId || (c.children && checkChildren(c.children)));
    };
    return child.id === activeId || (child.children && checkChildren(child.children));
  }) || false;

  // Calculate indentation
  const paddingLeft = isNested
    ? TREE_INDENT_BASE + (currentLevel - 1) * TREE_INDENT_INCREMENT
    : 0;

  // Calculate connector line position
  const connectorLeft = isNested
    ? 16 + (currentLevel - 1) * TREE_INDENT_INCREMENT
    : 0;

  // Track scroll progress for the active item
  useEffect(() => {
    if (!isActive || !itemRef.current) return;

    const element = document.getElementById(item.id);
    if (!element) return;

    const updateProgress = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementTop = rect.top;
      const elementHeight = rect.height;

      // Calculate progress: 0 when element is above viewport, 1 when below
      let progress = 0;
      if (elementTop < windowHeight / 2) {
        // Element is in or above viewport
        progress = Math.max(0, Math.min(1, 1 - (elementTop / (windowHeight / 2))));
      } else {
        // Element is below viewport
        progress = 1;
      }

      setScrollProgress(progress);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [isActive, item.id]);

  // Active state bar with animation
  const activeBar = (isActive || hasActiveChild) && isNested ? (
    variant === "circuit" ? (
      // Circuit active bar (Solid line)
      <div
        className="absolute inset-y-0 w-[2px] bg-primary z-10 transition-all duration-300 ease-out"
        style={{
          left: `${Math.max(connectorLeft, 0)}px`,
          opacity: isActive ? 1 : 0.5,
          height: isActive ? '100%' : '0%',
          top: '0',
        }}
        aria-hidden="true"
      />
    ) : (
      // Default active bar
      <div
        className="absolute inset-y-0 w-1 rounded-full bg-primary z-10 transition-all duration-300 ease-out"
        style={{
          left: `${Math.max(connectorLeft - 2, 0)}px`,
          opacity: isActive ? 1 : 0.5,
          transform: isActive ? 'scaleY(1)' : 'scaleY(0.8)',
        }}
        aria-hidden="true"
      >
        {/* Animated progress indicator */}
        {isActive && (
          <div
            className="absolute top-0 left-0 right-0 bg-primary/50 rounded-full transition-all duration-150"
            style={{
              height: `${scrollProgress * 100}%`,
            }}
          />
        )}
      </div>
    )
  ) : null;

  // Active state background
  const activeBackground = (isActive || hasActiveChild) && isNested ? (
    <div
      className={cn(
        "absolute inset-y-0 transition-opacity duration-300",
        variant === "circuit" ? "bg-primary/5" : "bg-primary/10"
      )}
      style={{
        left: `${Math.max(connectorLeft, 0)}px`,
        right: 0,
        opacity: isActive ? 1 : 0.5,
      }}
      aria-hidden="true"
    />
  ) : null;

  // Hover state background
  const hoverBackground = isNested ? (
    <div
      className="absolute inset-y-0 bg-muted/30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
      style={{
        left: `${Math.max(connectorLeft, 0)}px`,
        right: 0,
      }}
      aria-hidden="true"
    />
  ) : null;

  // Vertical connector line for parent items with children
  const hasChildren = item.children && item.children.length > 0;
  const verticalConnector = hasChildren && isNested ? (
    <div
      className="absolute left-0 top-full w-px transition-colors duration-300"
      style={{
        left: `${connectorLeft}px`,
        height: 'calc(100% - 1.5rem)',
        backgroundColor: (isActive || hasActiveChild)
          ? 'hsl(var(--primary) / 0.3)'
          : 'hsl(var(--border))',
      }}
      aria-hidden="true"
    />
  ) : null;

  // 45-degree connector for circuit variant (Circuit Style)
  // This connects the parent to the child level
  const circuitConnector = variant === "circuit" && hasChildren && (isActive || hasActiveChild) ? (
    <div
      className="absolute pointer-events-none text-border"
      style={{
        left: `${connectorLeft + 6}px`, // Adjust starting position
        top: '100%', // Start from bottom of item
        width: `${TREE_INDENT_INCREMENT}px`,
        height: '16px', // Increased height for better turn
        zIndex: 0,
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 24 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="overflow-visible"
      >
        <path
          d="M 0 0 V 8 H 24"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          className={cn("transition-colors duration-300", (isActive || hasActiveChild) ? "text-primary/50" : "text-border")}
        />
      </svg>
    </div>
  ) : null;

  return (
    <li ref={itemRef}>
      <button
        type="button"
        onClick={() => onItemClick(item.id)}
        className={cn(
          "relative flex items-start gap-2 w-full text-left py-1.5 px-2 rounded-md transition-all duration-200 group",
          "hover:text-foreground",
          isActive
            ? isNested
              ? "text-primary font-medium"
              : "text-foreground font-semibold"
            : "text-muted-foreground",
          isActive && !isNested && "bg-muted/50",
          (hasActiveChild && !isActive) && "text-foreground/80",
          variant === "circuit" && isNested && "pl-8" // Add extra padding for the connector
        )}
        style={isNested && variant !== "circuit" ? { paddingLeft: `${paddingLeft}px` } : undefined}
      >
        {/* Vertical connector line for items with children */}
        {verticalConnector}

        {/* Hover background */}
        {hoverBackground}

        {/* Active background */}
        {activeBackground}

        {/* Active bar with animation */}
        {activeBar}

        {/* Circuit Connector */}
        {circuitConnector}

        {/* Content */}
        <span className="flex-1 leading-relaxed transition-all duration-200">
          {item.label}
        </span>
      </button>

      {/* Render children */}
      {item.children && item.children.length > 0 && (
        <TreeItemContext.Provider value={{ level: currentLevel + 1 }}>
          <ul className="space-y-0.5 relative ml-0">
            {/* Vertical connector line for children - runs along left side */}
            {isNested && variant !== "circuit" && (
              <div
                className="absolute left-0 top-0 bottom-0 w-px transition-all duration-300"
                style={{
                  left: `${connectorLeft}px`,
                  backgroundColor: (isActive || hasActiveChild)
                    ? 'hsl(var(--primary) / 0.3)'
                    : 'hsl(var(--border))',
                  opacity: (isActive || hasActiveChild) ? 1 : 0.3,
                }}
                aria-hidden="true"
              />
            )}

            {/* Circuit Vertical Line for Children */}
            {isNested && variant === "circuit" && (
              <div
                className="absolute left-0 top-0 bottom-0 w-px transition-all duration-300"
                style={{
                  left: `${connectorLeft + TREE_INDENT_INCREMENT}px`, // Shifted right for children
                  backgroundColor: (isActive || hasActiveChild)
                    ? 'hsl(var(--primary) / 0.3)'
                    : 'hsl(var(--border))',
                  opacity: (isActive || hasActiveChild) ? 1 : 0.3,
                }}
                aria-hidden="true"
              />
            )}

            {/* Horizontal connector line from parent to first child - ONLY FOR DEFAULT VARIANT */}
            {isNested && variant !== "circuit" && (
              <div
                className="absolute left-0 top-0 h-px transition-all duration-300"
                style={{
                  left: `${connectorLeft}px`,
                  width: `${TREE_INDENT_INCREMENT}px`,
                  backgroundColor: (isActive || hasActiveChild)
                    ? 'hsl(var(--primary) / 0.3)'
                    : 'hsl(var(--border))',
                  opacity: (isActive || hasActiveChild) ? 1 : 0.3,
                }}
                aria-hidden="true"
              />
            )}
            {item.children.map((child) => (
              <TableOfContentsItem key={child.id} item={child} />
            ))}
          </ul>
        </TreeItemContext.Provider>
      )}
    </li>
  );
});
TableOfContentsItem.displayName = "TableOfContentsItem";

export { TableOfContents };

