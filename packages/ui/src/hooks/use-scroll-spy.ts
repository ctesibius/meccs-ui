import { useState, useEffect, useRef, useCallback } from "react";

interface UseScrollSpyOptions {
  /**
   * CSS selector for elements to observe (e.g., "h1, h2, h3")
   */
  selector?: string;
  /**
   * Root margin for Intersection Observer (e.g., "-100px 0px -66%")
   */
  rootMargin?: string;
  /**
   * Threshold for Intersection Observer (0-1)
   */
  threshold?: number | number[];
  /**
   * Offset from top of viewport to consider element active
   */
  offset?: number;
  /**
   * Whether scroll spy is enabled
   */
  enabled?: boolean;
}

interface UseScrollSpyReturn {
  /**
   * Currently active element ID
   */
  activeId: string | null;
  /**
   * Manually set the active ID (overrides scroll spy)
   */
  setActiveId: (id: string | null) => void;
}

/**
 * Hook to detect which element is currently in viewport using Intersection Observer
 * Supports manual override via setActiveId
 */
export function useScrollSpy({
  selector = "h1, h2, h3, h4, h5, h6",
  rootMargin = "-100px 0px -66%",
  threshold = 0,
  offset = 0,
  enabled = true,
}: UseScrollSpyOptions = {}): UseScrollSpyReturn {
  const [activeId, setActiveIdState] = useState<string | null>(null);
  const [manualId, setManualId] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementsRef = useRef<Map<string, Element>>(new Map());

  // Manual override function
  const setActiveId = useCallback((id: string | null) => {
    setManualId(id);
    setActiveIdState(id);
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    // Find all elements matching the selector
    const elements = Array.from(document.querySelectorAll(selector));

    if (elements.length === 0) {
      return;
    }

    // Store elements in map for quick lookup
    elementsRef.current.clear();
    elements.forEach((el) => {
      const id = el.id || el.getAttribute("data-id") || el.textContent?.trim().toLowerCase().replace(/\s+/g, "-") || "";
      if (id) {
        elementsRef.current.set(id, el);
        // Ensure element has an ID
        if (!el.id && !el.getAttribute("data-id")) {
          el.id = id;
        }
      }
    });

    // Create Intersection Observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Only update if not manually overridden
        if (manualId !== null) {
          return;
        }

        // Find the entry with the highest intersection ratio
        let maxRatio = -1;
        let maxEntry: IntersectionObserverEntry | null = null;

        entries.forEach((entry) => {
          if (entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            maxEntry = entry;
          }
        });

        // If we have an entry in view, use it
        if (maxEntry && maxEntry.isIntersecting) {
          const id = maxEntry.target.id || maxEntry.target.getAttribute("data-id") || "";
          if (id) {
            setActiveIdState(id);
          }
        } else {
          // Fallback: find the first element above viewport
          const sortedElements = Array.from(elementsRef.current.entries())
            .map(([id, el]) => ({ id, el, rect: el.getBoundingClientRect() }))
            .filter(({ rect }) => rect.top <= offset + 100)
            .sort((a, b) => b.rect.top - a.rect.top);

          if (sortedElements.length > 0) {
            setActiveIdState(sortedElements[0].id);
          }
        }
      },
      {
        rootMargin,
        threshold,
      }
    );

    // Observe all elements
    elements.forEach((el) => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    // Initial check for active element
    const checkInitialActive = () => {
      if (manualId !== null) {
        return;
      }

      const sortedElements = Array.from(elementsRef.current.entries())
        .map(([id, el]) => ({ id, el, rect: el.getBoundingClientRect() }))
        .filter(({ rect }) => rect.top <= window.innerHeight / 2)
        .sort((a, b) => b.rect.top - a.rect.top);

      if (sortedElements.length > 0) {
        setActiveIdState(sortedElements[0].id);
      }
    };

    // Check after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(checkInitialActive, 100);

    return () => {
      clearTimeout(timeoutId);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      elementsRef.current.clear();
    };
  }, [selector, rootMargin, threshold, offset, enabled, manualId]);

  // Reset manual override after scroll completes (allows temporary override for smooth scrolling)
  useEffect(() => {
    if (manualId !== null) {
      let scrollTimeout: NodeJS.Timeout;
      const onScroll = () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          setManualId(null);
        }, 150);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      const timeoutId = setTimeout(() => {
        setManualId(null);
      }, 500); // Fallback: reset after 500ms if no scroll

      return () => {
        clearTimeout(timeoutId);
        window.removeEventListener('scroll', onScroll);
        clearTimeout(scrollTimeout);
      };
    }
  }, [manualId]);

  return {
    activeId: manualId !== null ? manualId : activeId,
    setActiveId,
  };
}

