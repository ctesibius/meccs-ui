import * as React from "react";
import { useState, useRef, useEffect } from "react";

import { cn } from "@/lib/utils";

interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal" | "both";
  fadeMask?: boolean;
}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, children, orientation = "vertical", fadeMask = true, ...props }, ref) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [scrollbarVisible, setScrollbarVisible] = useState(false);

    useEffect(() => {
      const element = scrollRef.current;
      if (!element) return;

      const checkScrollbar = () => {
        const hasVerticalScroll = element.scrollHeight > element.clientHeight;
        const hasHorizontalScroll = element.scrollWidth > element.clientWidth;

        if (orientation === "vertical") {
          setScrollbarVisible(hasVerticalScroll);
        } else if (orientation === "horizontal") {
          setScrollbarVisible(hasHorizontalScroll);
        } else {
          setScrollbarVisible(hasVerticalScroll || hasHorizontalScroll);
        }
      };

      checkScrollbar();

      const resizeObserver = new ResizeObserver(checkScrollbar);
      resizeObserver.observe(element);

      return () => {
        resizeObserver.disconnect();
      };
    }, [orientation]);

    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden", className)}
        {...props}
      >
        <div
          ref={scrollRef}
          className={cn(
            "h-full w-full overflow-auto",
            orientation === "vertical" && "overflow-x-hidden",
            orientation === "horizontal" && "overflow-y-hidden",
            scrollbarVisible && "scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border hover:scrollbar-thumb-border/80",
            fadeMask && "[mask-image:linear-gradient(to_bottom,transparent,white_16px,white_calc(100%-16px),transparent)]"
          )}
        >
          {children}
        </div>
      </div>
    );
  }
);
ScrollArea.displayName = "ScrollArea";

interface ScrollBarProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal";
}

const ScrollBar = React.forwardRef<HTMLDivElement, ScrollBarProps>(
  ({ className, orientation = "vertical", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex touch-none select-none transition-colors",
          orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]",
          orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]",
          className
        )}
        {...props}
      >
        <div className="relative flex-1 rounded-full bg-border" />
      </div>
    );
  }
);
ScrollBar.displayName = "ScrollBar";

export { ScrollArea, ScrollBar };