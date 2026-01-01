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
   * Currently active element ID (first visible item for backward compatibility)
   */
  activeId: string | null;
  /**
   * Array of all visible element IDs in viewport
   */
  visibleIds: string[];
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
  const [visibleIds, setVisibleIds] = useState<string[]>([]);
  const [manualId, setManualId] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const visibleObserverRef = useRef<IntersectionObserver | null>(null);
  const contentSectionObserverRef = useRef<IntersectionObserver | null>(null);
  const elementsRef = useRef<Map<string, Element>>(new Map());
  const contentSectionsRef = useRef<Map<string, Element>>(new Map()); // Maps heading ID to its content section sentinel
  const visibleSetRef = useRef<Set<string>>(new Set());
  const contentVisibleSetRef = useRef<Set<string>>(new Set()); // Headings whose content sections are visible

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
    contentSectionsRef.current.clear();

    // Helper to get heading level from tag name (h1 = 1, h2 = 2, etc.)
    const getHeadingLevel = (el: Element): number => {
      const match = el.tagName.match(/^H(\d)$/i);
      return match ? parseInt(match[1], 10) : 0;
    };

    // Create content section sentinels for each heading
    // A content section is everything from a heading until the next heading of same or higher level
    elements.forEach((el, index) => {
      const id = el.id || el.getAttribute("data-id") || el.textContent?.trim().toLowerCase().replace(/\s+/g, "-") || "";
      if (id) {
        elementsRef.current.set(id, el);
        // Ensure element has an ID
        if (!el.id && !el.getAttribute("data-id")) {
          el.id = id;
        }

        // Find the next heading of same or higher level to determine content section boundary
        const currentLevel = getHeadingLevel(el);
        let contentEnd: Element | null = null;

        // Look ahead to find the next heading of same or higher level
        for (let i = index + 1; i < elements.length; i++) {
          const nextEl = elements[i];
          const nextLevel = getHeadingLevel(nextEl);
          if (nextLevel > 0 && nextLevel <= currentLevel) {
            contentEnd = nextEl;
            break;
          }
        }

        // Create a sentinel element right before the next heading (or at end of document)
        // This sentinel marks the end of this heading's content section
        if (contentEnd) {
          // Check if sentinel already exists
          let sentinel = document.querySelector(`[data-content-section="${id}"]`);
          if (!sentinel) {
            sentinel = document.createElement('div');
            sentinel.setAttribute('data-content-section', id);
            sentinel.style.position = 'absolute';
            sentinel.style.width = '1px';
            sentinel.style.height = '1px';
            sentinel.style.pointerEvents = 'none';
            sentinel.style.visibility = 'hidden';
            // Insert sentinel right before the next heading
            contentEnd.parentElement?.insertBefore(sentinel, contentEnd);
          }
          contentSectionsRef.current.set(id, sentinel);

          // #region agent log
          fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-scroll-spy.ts:content-section',message:'[CONTENT-SECTION] Created content section sentinel',data:{headingId:id,headingLevel:currentLevel,nextHeadingId:contentEnd.id || contentEnd.getAttribute('data-id') || 'unknown',sentinelExists:!!sentinel},timestamp:Date.now(),sessionId:'debug-session',runId:'content-section',hypothesisId:'A'})}).catch(()=>{});
          // #endregion
        } else {
          // Last heading - create sentinel at end of document body
          let sentinel = document.querySelector(`[data-content-section="${id}"]`);
          if (!sentinel) {
            sentinel = document.createElement('div');
            sentinel.setAttribute('data-content-section', id);
            sentinel.style.position = 'absolute';
            sentinel.style.width = '1px';
            sentinel.style.height = '1px';
            sentinel.style.pointerEvents = 'none';
            sentinel.style.visibility = 'hidden';
            document.body.appendChild(sentinel);
          }
          contentSectionsRef.current.set(id, sentinel);

          // #region agent log
          fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-scroll-spy.ts:content-section-last',message:'[CONTENT-SECTION] Created content section sentinel for last heading',data:{headingId:id,headingLevel:currentLevel,isLast:true},timestamp:Date.now(),sessionId:'debug-session',runId:'content-section',hypothesisId:'A'})}).catch(()=>{});
          // #endregion
        }
      }
    });

    // Create Intersection Observer for activeId (backward compatibility)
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

    // Create separate Intersection Observer for visibleIds (tracks all visible items)
    // Uses fumadocs-style settings: threshold 0.98, rootMargin '0px'
    visibleObserverRef.current = new IntersectionObserver(
      (entries) => {
        // Only update if not manually overridden
        if (manualId !== null) {
          return;
        }

        const visibleSet = visibleSetRef.current;

        // Update visible set based on intersection entries
        entries.forEach((entry) => {
          const id = entry.target.id || entry.target.getAttribute("data-id") || "";
          if (!id) return;

          if (entry.isIntersecting) {
            visibleSet.add(id);
          } else {
            visibleSet.delete(id);
          }
        });

        // Merge heading visibility with content section visibility
        const allVisible = new Set(visibleSet);
        contentVisibleSetRef.current.forEach((id) => allVisible.add(id));

        // Convert to array and update state
        const visibleArray = Array.from(allVisible);

        // #region agent log
        fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-scroll-spy.ts:merge-visibility',message:'[MERGE-VISIBILITY] Merging heading and content visibility',data:{headingVisible:Array.from(visibleSet),contentVisible:Array.from(contentVisibleSetRef.current),merged:visibleArray,headingCount:visibleSet.size,contentCount:contentVisibleSetRef.current.size,mergedCount:visibleArray.length},timestamp:Date.now(),sessionId:'debug-session',runId:'content-section',hypothesisId:'D'})}).catch(()=>{});
        // #endregion

        setVisibleIds(visibleArray);

        // Update activeId to first visible item if no activeId is set
        if (visibleArray.length > 0 && !activeId) {
          setActiveIdState(visibleArray[0]);
        }
      },
      {
        rootMargin: '0px',
        threshold: 0.98,
      }
    );

    // Create Intersection Observer for content sections
    // Observes sentinel elements that mark the end of each heading's content section
    contentSectionObserverRef.current = new IntersectionObserver(
      (entries) => {
        // Only update if not manually overridden
        if (manualId !== null) {
          return;
        }

        const contentVisibleSet = contentVisibleSetRef.current;

        // Update content section visibility based on sentinel intersections
        entries.forEach((entry) => {
          const headingId = entry.target.getAttribute("data-content-section");
          if (!headingId) return;

          // Check if heading itself is already visible (to avoid double-counting)
          const headingIsVisible = visibleSetRef.current.has(headingId);

          // If heading is visible, don't mark content section as visible (heading observer handles it)
          if (headingIsVisible) {
            contentVisibleSet.delete(headingId);
            return;
          }

          // Content section is visible if we haven't scrolled past the sentinel yet
          // The sentinel marks the end of the content section
          const rect = entry.target.getBoundingClientRect();
          const viewportTop = 0;
          const viewportBottom = window.innerHeight;

          // Get the heading element to check its position
          const headingEl = elementsRef.current.get(headingId);
          const headingRect = headingEl ? headingEl.getBoundingClientRect() : null;

          // Content section is visible if:
          // 1. Heading is not visible (we've scrolled past it), AND
          // 2. Sentinel is above viewport bottom (we haven't scrolled past the content section yet)
          // This means: heading is above viewport AND sentinel is below viewport top
          const headingIsAboveViewport = headingRect ? headingRect.bottom < viewportTop : false;
          const sentinelIsBelowViewportTop = rect.top > viewportTop;
          const sentinelIsAboveViewportBottom = rect.top < viewportBottom;

          // Content section is visible if heading is scrolled past but sentinel is still in/above viewport
          if (headingIsAboveViewport && sentinelIsBelowViewportTop && sentinelIsAboveViewportBottom) {
            contentVisibleSet.add(headingId);

            // #region agent log
            fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-scroll-spy.ts:content-visible',message:'[CONTENT-VISIBLE] Content section visible',data:{headingId,sentinelTop:rect.top,headingBottom:headingRect?.bottom,viewportTop,viewportBottom,headingIsAboveViewport,sentinelIsBelowViewportTop,sentinelIsAboveViewportBottom,reason:'heading-past-sentinel-in-viewport'},timestamp:Date.now(),sessionId:'debug-session',runId:'content-section',hypothesisId:'B'})}).catch(()=>{});
            // #endregion
          } else {
            contentVisibleSet.delete(headingId);

            // #region agent log
            fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-scroll-spy.ts:content-hidden',message:'[CONTENT-HIDDEN] Content section hidden',data:{headingId,sentinelTop:rect.top,headingBottom:headingRect?.bottom,viewportTop,viewportBottom,headingIsAboveViewport,sentinelIsBelowViewportTop,sentinelIsAboveViewportBottom,reason:!headingIsAboveViewport ? 'heading-still-visible' : !sentinelIsBelowViewportTop ? 'sentinel-above-viewport' : 'sentinel-below-viewport'},timestamp:Date.now(),sessionId:'debug-session',runId:'content-section',hypothesisId:'B'})}).catch(()=>{});
            // #endregion
          }
        });

        // Trigger update of visibleIds by merging with heading visibility
        const visibleSet = visibleSetRef.current;
        const allVisible = new Set(visibleSet);
        contentVisibleSetRef.current.forEach((id) => allVisible.add(id));
        const visibleArray = Array.from(allVisible);
        setVisibleIds(visibleArray);
      },
      {
        rootMargin: '0px',
        threshold: 0,
      }
    );

    // Observe all elements with both observers
    elements.forEach((el) => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
      if (visibleObserverRef.current) {
        visibleObserverRef.current.observe(el);
      }
    });

    // Observe all content section sentinels
    contentSectionsRef.current.forEach((sentinel, headingId) => {
      if (contentSectionObserverRef.current) {
        contentSectionObserverRef.current.observe(sentinel);
      }
    });

    // Initial check for active element and visible elements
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

      // Check for initially visible elements (headings)
      const initiallyVisible: string[] = [];
      elementsRef.current.forEach((el, id) => {
        const rect = el.getBoundingClientRect();
        const viewTop = 0;
        const viewBottom = window.innerHeight;
        // Element is visible if it intersects with viewport
        if (rect.top < viewBottom && rect.bottom > viewTop) {
          initiallyVisible.push(id);
        }
      });

      // Check for initially visible content sections
      // Only mark as visible if heading itself is not visible
      const initiallyVisibleContent: string[] = [];
      contentSectionsRef.current.forEach((sentinel, headingId) => {
        // Skip if heading is already visible
        if (initiallyVisible.includes(headingId)) {
          return;
        }
        const headingEl = elementsRef.current.get(headingId);
        const headingRect = headingEl ? headingEl.getBoundingClientRect() : null;
        const sentinelRect = sentinel.getBoundingClientRect();
        const viewportTop = 0;
        const viewportBottom = window.innerHeight;

        // Content section is visible if heading is scrolled past but sentinel is still in viewport
        const headingIsAboveViewport = headingRect ? headingRect.bottom < viewportTop : false;
        const sentinelIsBelowViewportTop = sentinelRect.top > viewportTop;
        const sentinelIsAboveViewportBottom = sentinelRect.top < viewportBottom;

        if (headingIsAboveViewport && sentinelIsBelowViewportTop && sentinelIsAboveViewportBottom) {
          initiallyVisibleContent.push(headingId);
        }
      });

      // Merge heading and content section visibility
      const allInitiallyVisible = new Set([...initiallyVisible, ...initiallyVisibleContent]);
      if (allInitiallyVisible.size > 0) {
        setVisibleIds(Array.from(allInitiallyVisible));
        visibleSetRef.current = new Set(initiallyVisible);
        contentVisibleSetRef.current = new Set(initiallyVisibleContent);
      }
    };

    // Check after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(checkInitialActive, 100);

    // Add scroll listener to update content section visibility on scroll
    // IntersectionObserver might not fire frequently enough for smooth updates
    const updateContentSectionVisibility = () => {
      if (manualId !== null) {
        return;
      }

      const viewportTop = 0;
      const viewportBottom = window.innerHeight;
      let hasChanges = false;

      // Check each content section
      contentSectionsRef.current.forEach((sentinel, headingId) => {
        // Skip if heading is already visible
        if (visibleSetRef.current.has(headingId)) {
          if (contentVisibleSetRef.current.has(headingId)) {
            contentVisibleSetRef.current.delete(headingId);
            hasChanges = true;
          }
          return;
        }

        const headingEl = elementsRef.current.get(headingId);
        const headingRect = headingEl ? headingEl.getBoundingClientRect() : null;
        const sentinelRect = sentinel.getBoundingClientRect();

        // Content section is visible if heading is scrolled past but sentinel is still in viewport
        const headingIsAboveViewport = headingRect ? headingRect.bottom < viewportTop : false;
        const sentinelIsBelowViewportTop = sentinelRect.top > viewportTop;
        const sentinelIsAboveViewportBottom = sentinelRect.top < viewportBottom;

        const shouldBeVisible = headingIsAboveViewport && sentinelIsBelowViewportTop && sentinelIsAboveViewportBottom;
        const isCurrentlyVisible = contentVisibleSetRef.current.has(headingId);

        if (shouldBeVisible && !isCurrentlyVisible) {
          contentVisibleSetRef.current.add(headingId);
          hasChanges = true;
          // #region agent log
          fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-scroll-spy.ts:scroll-content-visible',message:'[CONTENT-VISIBLE] Content section visible (scroll)',data:{headingId,sentinelTop:sentinelRect.top,headingBottom:headingRect?.bottom,viewportTop,viewportBottom,reason:'heading-past-sentinel-in-viewport'},timestamp:Date.now(),sessionId:'debug-session',runId:'content-section',hypothesisId:'C'})}).catch(()=>{});
          // #endregion
        } else if (!shouldBeVisible && isCurrentlyVisible) {
          contentVisibleSetRef.current.delete(headingId);
          hasChanges = true;
          // #region agent log
          fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-scroll-spy.ts:scroll-content-hidden',message:'[CONTENT-HIDDEN] Content section hidden (scroll)',data:{headingId,sentinelTop:sentinelRect.top,headingBottom:headingRect?.bottom,viewportTop,viewportBottom,reason:!headingIsAboveViewport ? 'heading-still-visible' : !sentinelIsBelowViewportTop ? 'sentinel-above-viewport' : 'sentinel-below-viewport'},timestamp:Date.now(),sessionId:'debug-session',runId:'content-section',hypothesisId:'C'})}).catch(()=>{});
          // #endregion
        }
      });

      // Only update state if there were changes
      if (!hasChanges) {
        return;
      }

      // Merge and update visibleIds
      const visibleSet = visibleSetRef.current;
      const allVisible = new Set(visibleSet);
      contentVisibleSetRef.current.forEach((id) => allVisible.add(id));
      const visibleArray = Array.from(allVisible);

      // #region agent log
      fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-scroll-spy.ts:scroll-merge-visibility',message:'[MERGE-VISIBILITY] Merging visibility on scroll',data:{headingVisible:Array.from(visibleSet),contentVisible:Array.from(contentVisibleSetRef.current),merged:visibleArray,headingCount:visibleSet.size,contentCount:contentVisibleSetRef.current.size,mergedCount:visibleArray.length},timestamp:Date.now(),sessionId:'debug-session',runId:'content-section',hypothesisId:'D'})}).catch(()=>{});
      // #endregion

      setVisibleIds(visibleArray);
    };

    // Throttle scroll events for performance
    let scrollTimeout: NodeJS.Timeout | null = null;
    const onScroll = () => {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      scrollTimeout = setTimeout(() => {
        updateContentSectionVisibility();
      }, 16); // ~60fps
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimeout(timeoutId);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      window.removeEventListener('scroll', onScroll);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      if (visibleObserverRef.current) {
        visibleObserverRef.current.disconnect();
      }
      if (contentSectionObserverRef.current) {
        contentSectionObserverRef.current.disconnect();
      }
      // Clean up sentinel elements
      contentSectionsRef.current.forEach((sentinel) => {
        sentinel.remove();
      });
      elementsRef.current.clear();
      contentSectionsRef.current.clear();
      visibleSetRef.current.clear();
      contentVisibleSetRef.current.clear();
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
    visibleIds: manualId !== null ? [manualId] : visibleIds,
    setActiveId,
  };
}

