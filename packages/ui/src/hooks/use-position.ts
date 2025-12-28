import { useEffect, useState, useRef, useCallback } from 'react';

interface Position {
  top: number;
  left: number;
  transformOrigin: string;
}

interface UsePositionOptions {
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end';
  offset?: number;
  enabled?: boolean;
  autoFlip?: boolean; // Automatically flip to opposite side if overflow detected
  preferredPlacements?: string[]; // Fallback placements in order of preference
}

export function usePosition(
  triggerRef: React.RefObject<HTMLElement>,
  contentRef: React.RefObject<HTMLElement>,
  options: UsePositionOptions = {}
) {
  const { placement = 'bottom', offset = 8, enabled = true, autoFlip = false, preferredPlacements } = options;
  const [position, setPosition] = useState<Position>({ top: 0, left: 0, transformOrigin: 'top' });
  const [actualPlacement, setActualPlacement] = useState<string>(placement);

  // Helper function to get fallback placements
  const getFallbackPlacements = useCallback((originalPlace: string): string[] => {
    const fallbackMap: Record<string, string[]> = {
      'right': ['left', 'bottom', 'top'],
      'right-start': ['left-start', 'right-end', 'left', 'bottom-start', 'top-start'],
      'right-end': ['left-end', 'right-start', 'left', 'bottom-end', 'top-end'],
      'left': ['right', 'bottom', 'top'],
      'left-start': ['right-start', 'left-end', 'right', 'bottom-start', 'top-start'],
      'left-end': ['right-end', 'left-start', 'right', 'bottom-end', 'top-end'],
      'bottom': ['top', 'right', 'left'],
      'bottom-start': ['top-start', 'bottom-end', 'top', 'right-start', 'left-start'],
      'bottom-end': ['top-end', 'bottom-start', 'top', 'right-end', 'left-end'],
      'top': ['bottom', 'right', 'left'],
      'top-start': ['bottom-start', 'top-end', 'bottom', 'right-start', 'left-start'],
      'top-end': ['bottom-end', 'top-start', 'bottom', 'right-end', 'left-end'],
    };
    return fallbackMap[originalPlace] || [originalPlace];
  }, []);

  useEffect(() => {
    if (!enabled || !triggerRef.current) {
      // #region agent log
      fetch('http://127.0.0.1:7248/ingest/4eccc97d-2fcf-480a-b331-4955ef2ccf32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-position.ts:45',message:'usePosition early return',data:{enabled,triggerRefExists:!!triggerRef.current},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'})}).catch(()=>{});
      // #endregion
      return;
    }

    const updatePosition = () => {
      if (!triggerRef.current) {
        // #region agent log
        fetch('http://127.0.0.1:7248/ingest/4eccc97d-2fcf-480a-b331-4955ef2ccf32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-position.ts:48',message:'updatePosition triggerRef null',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'})}).catch(()=>{});
        // #endregion
        return;
      }

      const triggerRect = triggerRef.current.getBoundingClientRect();
      // #region agent log
      fetch('http://127.0.0.1:7248/ingest/4eccc97d-2fcf-480a-b331-4955ef2ccf32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-position.ts:51',message:'updatePosition triggerRect',data:{triggerRect:{top:triggerRect.top,left:triggerRect.left,width:triggerRect.width,height:triggerRect.height},triggerTag:triggerRef.current.tagName},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
      // #endregion
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      let top = 0;
      let left = 0;
      let transformOrigin = '';

      // Wait for content to be rendered
      const contentWidth = contentRef.current?.offsetWidth || 320; // Match ColorPicker default
      const contentHeight = contentRef.current?.offsetHeight || 500;

      // Function to calculate position for a given placement
      const calculatePosition = (place: string) => {
        let calcTop = 0;
        let calcLeft = 0;
        let calcTransformOrigin = '';

        switch (place) {
        case 'top':
            calcTop = triggerRect.top - contentHeight - offset;
            calcLeft = triggerRect.left + triggerRect.width / 2 - contentWidth / 2;
            calcTransformOrigin = 'bottom';
          break;
        case 'top-start':
            calcTop = triggerRect.top - contentHeight - offset;
            calcLeft = triggerRect.left;
            calcTransformOrigin = 'bottom left';
          break;
        case 'top-end':
            calcTop = triggerRect.top - contentHeight - offset;
            calcLeft = triggerRect.right - contentWidth;
            calcTransformOrigin = 'bottom right';
          break;
        case 'bottom':
            calcTop = triggerRect.bottom + offset;
            calcLeft = triggerRect.left + triggerRect.width / 2 - contentWidth / 2;
            calcTransformOrigin = 'top';
          break;
        case 'bottom-start':
            calcTop = triggerRect.bottom + offset;
            calcLeft = triggerRect.left;
            calcTransformOrigin = 'top left';
          break;
        case 'bottom-end':
            calcTop = triggerRect.bottom + offset;
            calcLeft = triggerRect.right - contentWidth;
            calcTransformOrigin = 'top right';
          break;
        case 'left':
            calcTop = triggerRect.top + triggerRect.height / 2 - contentHeight / 2;
            calcLeft = triggerRect.left - contentWidth - offset;
            calcTransformOrigin = 'right';
            break;
          case 'left-start':
            calcTop = triggerRect.top;
            calcLeft = triggerRect.left - contentWidth - offset;
            calcTransformOrigin = 'top right';
            break;
          case 'left-end':
            calcTop = triggerRect.bottom - contentHeight;
            calcLeft = triggerRect.left - contentWidth - offset;
            calcTransformOrigin = 'bottom right';
          break;
        case 'right':
            calcTop = triggerRect.top + triggerRect.height / 2 - contentHeight / 2;
            calcLeft = triggerRect.right + offset;
            calcTransformOrigin = 'left';
            break;
          case 'right-start':
            calcTop = triggerRect.top;
            calcLeft = triggerRect.right + offset;
            calcTransformOrigin = 'top left';
            break;
          case 'right-end':
            calcTop = triggerRect.bottom - contentHeight;
            calcLeft = triggerRect.right + offset;
            calcTransformOrigin = 'bottom left';
            break;
        }

        return { calcTop, calcLeft, calcTransformOrigin };
      };

      // Check if position overflows viewport
      const checkOverflow = (calcTop: number, calcLeft: number) => {
        const overflowsTop = calcTop < 0;
        const overflowsBottom = calcTop + contentHeight > viewportHeight;
        const overflowsLeft = calcLeft < 0;
        const overflowsRight = calcLeft + contentWidth > viewportWidth;
        return { overflowsTop, overflowsBottom, overflowsLeft, overflowsRight };
      };

      // Determine best placement with auto-flip
      let bestPlacement = placement;
      let { calcTop, calcLeft, calcTransformOrigin } = calculatePosition(placement);
      let overflow = checkOverflow(calcTop, calcLeft);

      // If auto-flip is enabled and there's overflow, try alternative placements
      if (autoFlip && (overflow.overflowsTop || overflow.overflowsBottom || overflow.overflowsLeft || overflow.overflowsRight)) {
        // Generate fallback placements based on preferred or default order
        const fallbacks = preferredPlacements || getFallbackPlacements(placement);

        for (const fallbackPlace of fallbacks) {
          const fallbackPos = calculatePosition(fallbackPlace);
          const fallbackOverflow = checkOverflow(fallbackPos.calcTop, fallbackPos.calcLeft);

          // If this placement fits better (fewer overflows), use it
          const currentOverflowCount = [
            overflow.overflowsTop,
            overflow.overflowsBottom,
            overflow.overflowsLeft,
            overflow.overflowsRight
          ].filter(Boolean).length;

          const fallbackOverflowCount = [
            fallbackOverflow.overflowsTop,
            fallbackOverflow.overflowsBottom,
            fallbackOverflow.overflowsLeft,
            fallbackOverflow.overflowsRight
          ].filter(Boolean).length;

          if (fallbackOverflowCount < currentOverflowCount) {
            bestPlacement = fallbackPlace;
            calcTop = fallbackPos.calcTop;
            calcLeft = fallbackPos.calcLeft;
            calcTransformOrigin = fallbackPos.calcTransformOrigin;
            overflow = fallbackOverflow;
          break;
      }
        }
      }

      // Use calculated values
      top = calcTop;
      left = calcLeft;
      transformOrigin = calcTransformOrigin;
      setActualPlacement(bestPlacement);

      // Adjust for viewport boundaries (fine-tuning after auto-flip)
      // Only clamp horizontal position to keep dropdown visible
      if (left < 0) {
        left = offset;
      } else if (left + contentWidth > viewportWidth) {
        left = viewportWidth - contentWidth - offset;
      }

      // For vertical position: allow dropdown to follow trigger even when trigger is out of viewport
      // Only clamp when dropdown would overflow bottom AND trigger is still visible in viewport
      // This allows dropdown to maintain position relative to trigger when scrolling
      if (top + contentHeight > viewportHeight) {
        // Only clamp if trigger is still visible in viewport
        // If trigger is above or below viewport, don't clamp - let dropdown follow trigger
        if (triggerRect.bottom >= 0 && triggerRect.top < viewportHeight) {
          // Trigger is visible in viewport, clamp dropdown to keep it visible
        top = viewportHeight - contentHeight - offset;
        }
        // If trigger is above or below viewport, keep the calculated position to follow trigger
      }

      // Don't clamp when trigger is above viewport - let dropdown follow trigger
      // The dropdown should maintain its position relative to the trigger, even when trigger is out of view
      // This allows the dropdown to scroll with the page content, maintaining the relationship with the trigger

      // #region agent log
      fetch('http://127.0.0.1:7248/ingest/4eccc97d-2fcf-480a-b331-4955ef2ccf32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-position.ts:215',message:'updatePosition final position',data:{top,left,transformOrigin,placement:bestPlacement},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
      // #endregion
      setPosition({ top, left, transformOrigin });
    };

    // Helper function to find all scrollable ancestors
    const findScrollableAncestors = (element: HTMLElement): (Window | HTMLElement)[] => {
      const scrollables: (Window | HTMLElement)[] = [window];
      let current: HTMLElement | null = element;

      while (current && current !== document.body) {
        const style = window.getComputedStyle(current);
        const overflowY = style.overflowY;
        const overflowX = style.overflowX;
        const overflow = style.overflow;

        // Check if element is scrollable
        if (
          (overflow === 'auto' || overflow === 'scroll' || overflow === 'overlay') ||
          (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') ||
          (overflowX === 'auto' || overflowX === 'scroll' || overflowX === 'overlay')
        ) {
          // Check if it actually has scrollable content
          if (current.scrollHeight > current.clientHeight || current.scrollWidth > current.clientWidth) {
            scrollables.push(current);
          }
        }
        current = current.parentElement;
      }

      return scrollables;
    };

    // Update position immediately and after a short delay for content to render
    updatePosition();
    const timeoutId = setTimeout(updatePosition, 0);
    const delayedTimeoutId = setTimeout(updatePosition, 10); // Give content time to render

    // Find all scrollable ancestors
    const scrollableAncestors = triggerRef.current ? findScrollableAncestors(triggerRef.current) : [window];

    // Update position on scroll and resize
    // Listen to scroll events on all scrollable ancestors
    scrollableAncestors.forEach((scrollable) => {
      if (scrollable === window) {
    window.addEventListener('scroll', updatePosition, true);
      } else {
        scrollable.addEventListener('scroll', updatePosition, true);
      }
    });

    window.addEventListener('resize', updatePosition);

    // Watch for layout changes using ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      // Debounce to avoid excessive updates
      requestAnimationFrame(() => {
        updatePosition();
      });
    });

    // Observe the trigger element and its ancestors for layout changes
    if (triggerRef.current) {
      resizeObserver.observe(triggerRef.current);

      // Also observe parent elements that might affect positioning
      let parent: HTMLElement | null = triggerRef.current.parentElement;
      const parentsToObserve: HTMLElement[] = [];
      while (parent && parent !== document.body) {
        parentsToObserve.push(parent);
        resizeObserver.observe(parent);
        parent = parent.parentElement;
      }
    }

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(delayedTimeoutId);

      // Remove scroll listeners from all scrollable ancestors
      scrollableAncestors.forEach((scrollable) => {
        if (scrollable === window) {
      window.removeEventListener('scroll', updatePosition, true);
        } else {
          scrollable.removeEventListener('scroll', updatePosition, true);
        }
      });

      window.removeEventListener('resize', updatePosition);
      resizeObserver.disconnect();
    };
  }, [triggerRef, contentRef, placement, offset, enabled, autoFlip, preferredPlacements, getFallbackPlacements]);

  return position;
}
