import { useEffect, useState, useRef } from 'react';

interface UseSidebarAnimationProps {
  isSidebarOpen: boolean;
  animationDuration?: number; // in milliseconds
}

interface AnimationState {
  burgerWidth: number;
  burgerOpacity: number;
  searchMargin: number;
  isAnimating: boolean;
}

/**
 * Custom hook for animating sidebar collapse/expand with search input push animation
 *
 * Uses requestAnimationFrame for smooth, performant animations with easing
 * Burger icon is always visible, so we only animate the search input margin
 *
 * @param isSidebarOpen - Whether the sidebar is currently open
 * @param animationDuration - Duration of animation in milliseconds (default: 300ms)
 * @returns Animation state with styles for search input and gap
 */
export function useSidebarAnimation({
  isSidebarOpen,
  animationDuration = 300,
}: UseSidebarAnimationProps) {
  const [animationState, setAnimationState] = useState<AnimationState>(() => ({
    burgerWidth: 36, // Always visible now
    burgerOpacity: 1, // Always visible now
    searchMargin: isSidebarOpen ? 0 : 16, // 16px = gap-4
    isAnimating: false,
  }));

  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const prevSidebarOpenRef = useRef(isSidebarOpen);
  const animationStateRef = useRef(animationState);

  // Keep ref in sync with state
  useEffect(() => {
    animationStateRef.current = animationState;
  }, [animationState]);

  useEffect(() => {
    // Only animate if sidebar state actually changed
    if (prevSidebarOpenRef.current === isSidebarOpen) return;
    prevSidebarOpenRef.current = isSidebarOpen;

    // Cancel any ongoing animation
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    // Set target values - burger is always visible, only animate search margin
    const targetBurgerWidth = 36; // Always visible
    const targetBurgerOpacity = 1; // Always visible
    // When sidebar collapses, add margin-left to push search input rightward
    const targetSearchMargin = isSidebarOpen ? 0 : 16; // 16px = gap-4

    // Get current values from ref (synchronous)
    const startValues = {
      burgerWidth: animationStateRef.current.burgerWidth,
      burgerOpacity: animationStateRef.current.burgerOpacity,
      searchMargin: animationStateRef.current.searchMargin,
    };

    // Check if we need to animate (only search margin changes)
    const needsAnimation = startValues.searchMargin !== targetSearchMargin;

    if (!needsAnimation) {
      // Update to target values immediately if no animation needed
      setAnimationState({
        burgerWidth: targetBurgerWidth,
        burgerOpacity: targetBurgerOpacity,
        searchMargin: targetSearchMargin,
        isAnimating: false,
      });
      return;
    }

    // Set animating state
    setAnimationState((prev) => ({ ...prev, isAnimating: true }));

    // Start animation
    const startTime = performance.now();
    startTimeRef.current = startTime;

    // Easing function for smooth animation (ease-in-out cubic)
    const easeInOut = (t: number): number => {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animate = (currentTime: number) => {
      if (startTimeRef.current === null) return;

      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / animationDuration, 1);
      const easedProgress = easeInOut(progress);

      // Calculate interpolated values
      const burgerWidth =
        startValues.burgerWidth +
        (targetBurgerWidth - startValues.burgerWidth) * easedProgress;
      const burgerOpacity =
        startValues.burgerOpacity +
        (targetBurgerOpacity - startValues.burgerOpacity) * easedProgress;
      const searchMargin =
        startValues.searchMargin +
        (targetSearchMargin - startValues.searchMargin) * easedProgress;

      setAnimationState({
        burgerWidth,
        burgerOpacity,
        searchMargin,
        isAnimating: progress < 1,
      });

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        // Animation complete
        setAnimationState({
          burgerWidth: targetBurgerWidth,
          burgerOpacity: targetBurgerOpacity,
          searchMargin: targetSearchMargin,
          isAnimating: false,
        });
        animationFrameRef.current = null;
        startTimeRef.current = null;
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      startTimeRef.current = null;
    };
  }, [isSidebarOpen, animationDuration]);

  return {
    searchStyle: {
      marginLeft: `${animationState.searchMargin}px`,
      transition: animationState.isAnimating ? 'none' : 'all 0.2s ease-in-out',
    },
    gapStyle: {
      gap: '16px', // Always have gap since burger is always visible
      transition: animationState.isAnimating ? 'none' : 'gap 0.2s ease-in-out',
    },
    isAnimating: animationState.isAnimating,
  };
}
