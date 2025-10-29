import { useEffect, useState, useRef } from 'react';

interface Position {
  top: number;
  left: number;
  transformOrigin: string;
}

interface UsePositionOptions {
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
  offset?: number;
  enabled?: boolean;
}

export function usePosition(
  triggerRef: React.RefObject<HTMLElement>,
  contentRef: React.RefObject<HTMLElement>,
  options: UsePositionOptions = {}
) {
  const { placement = 'bottom', offset = 8, enabled = true } = options;
  const [position, setPosition] = useState<Position>({ top: 0, left: 0, transformOrigin: 'top' });

  useEffect(() => {
    if (!enabled || !triggerRef.current) return;

    const updatePosition = () => {
      if (!triggerRef.current) return;

      const triggerRect = triggerRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      let top = 0;
      let left = 0;
      let transformOrigin = '';

      // Wait for content to be rendered
      const contentWidth = contentRef.current?.offsetWidth || 320; // Match ColorPicker default
      const contentHeight = contentRef.current?.offsetHeight || 500;

      switch (placement) {
        case 'top':
          top = triggerRect.top - contentHeight - offset;
          left = triggerRect.left + triggerRect.width / 2 - contentWidth / 2;
          transformOrigin = 'bottom';
          break;
        case 'top-start':
          top = triggerRect.top - contentHeight - offset;
          left = triggerRect.left;
          transformOrigin = 'bottom left';
          break;
        case 'top-end':
          top = triggerRect.top - contentHeight - offset;
          left = triggerRect.right - contentWidth;
          transformOrigin = 'bottom right';
          break;
        case 'bottom':
          top = triggerRect.bottom + offset;
          left = triggerRect.left + triggerRect.width / 2 - contentWidth / 2;
          transformOrigin = 'top';
          break;
        case 'bottom-start':
          top = triggerRect.bottom + offset;
          left = triggerRect.left;
          transformOrigin = 'top left';
          break;
        case 'bottom-end':
          top = triggerRect.bottom + offset;
          left = triggerRect.right - contentWidth;
          transformOrigin = 'top right';
          break;
        case 'left':
          top = triggerRect.top + triggerRect.height / 2 - contentHeight / 2;
          left = triggerRect.left - contentWidth - offset;
          transformOrigin = 'right';
          break;
        case 'right':
          top = triggerRect.top + triggerRect.height / 2 - contentHeight / 2;
          left = triggerRect.right + offset;
          transformOrigin = 'left';
          break;
      }

      // Adjust for viewport boundaries
      if (left < 0) {
        left = offset;
      } else if (left + contentWidth > viewportWidth) {
        left = viewportWidth - contentWidth - offset;
      }

      if (top < 0) {
        top = offset;
      } else if (top + contentHeight > viewportHeight) {
        top = viewportHeight - contentHeight - offset;
      }

      setPosition({ top, left, transformOrigin });
    };

    // Update position immediately and after a short delay for content to render
    updatePosition();
    const timeoutId = setTimeout(updatePosition, 0);
    const delayedTimeoutId = setTimeout(updatePosition, 10); // Give content time to render

    // Update position on scroll and resize
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(delayedTimeoutId);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [triggerRef, contentRef, placement, offset, enabled]);

  return position;
}
