import * as React from "react";
import { useCallback, useRef, useState, useEffect, useMemo } from "react";
import { Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

// Slider Rating Variant Styles (component-specific)
const sliderRatingStyles = `
  .slider-rating-wrapper {
    display: inline-block;
    touch-action: none;
  }

  .slider-rating-main {
    position: relative;
    display: inline-block;
    overflow: hidden;
    white-space: nowrap;
    vertical-align: middle;
    user-select: none;
    touch-action: none;
  }

  .slider-rating-filled-icons {
    position: absolute;
    top: 0;
    overflow: hidden;
    display: inline-block;
    white-space: nowrap;
    isolation: isolate;
  }

  .slider-rating-empty-icons {
    display: inline-block;
    white-space: nowrap;
  }

  .slider-rating-empty-icons svg,
  .slider-rating-filled-icons svg {
    display: inline-block;
    vertical-align: middle;
  }

  .slider-rating-star-empty {
    fill: color-mix(in oklch, var(--foreground) 30%, transparent);
    stroke: none;
  }

  .slider-rating-star-filled {
    fill: oklch(0.75 0.20 70) !important;
    filter: drop-shadow(0 0 1.5px oklch(0.75 0.20 70 / 0.4));
    stroke: none;
  }
`;

interface SliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  showTooltip?: boolean;
  tooltipContent?: (value: number) => React.ReactNode;
  thumbClassName?: string;
  showGlow?: boolean;
  variant?: "default" | "neon" | "rating";
  maxRating?: number; // For rating variant, default is 5
  allowHalf?: boolean; // For rating variant, allow half-star ratings
}

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  ({
    className,
    value,
    defaultValue = [0],
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    orientation = "horizontal",
    showTooltip,
    tooltipContent,
    thumbClassName,
    showGlow = false,
    variant = "default",
    maxRating = 5,
    allowHalf,
    ...props
  }, ref) => {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const [isDragging, setIsDragging] = useState(false);
    const [dragIndex, setDragIndex] = useState(0);
    const [showTooltipState, setShowTooltipState] = useState(false);
    const [glowIndex, setGlowIndex] = useState<number | null>(null);
    const [isInteracting, setIsInteracting] = useState(false);
    const sliderRef = useRef<HTMLDivElement>(null);
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const updateValue = useCallback((newValue: number[]) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    }, [isControlled, onValueChange]);

    const getPercentage = useCallback((val: number) => {
      return ((val - min) / (max - min)) * 100;
    }, [min, max]);

    const getValueFromPercentage = useCallback((percentage: number) => {
      const rawValue = min + (percentage / 100) * (max - min);
      return Math.round(rawValue / step) * step;
    }, [min, max, step]);

    const handleMouseDown = useCallback((event: React.MouseEvent, index: number) => {
      if (disabled) return;
      event.preventDefault();
      setIsDragging(true);
      setDragIndex(index);
      setIsInteracting(true);
      if (showTooltip !== false) {
        setShowTooltipState(true);
      }
      if (showGlow) {
        setGlowIndex(index);
      }
    }, [disabled, showTooltip, showGlow]);

    const handleTrackClick = useCallback((event: React.MouseEvent) => {
      if (disabled || !sliderRef.current) return;

      const rect = sliderRef.current.getBoundingClientRect();
      const percentage = orientation === "horizontal"
        ? ((event.clientX - rect.left) / rect.width) * 100
        : ((rect.bottom - event.clientY) / rect.height) * 100;

      const clampedPercentage = Math.max(0, Math.min(100, percentage));
      const newValue = getValueFromPercentage(clampedPercentage);

      const updatedValue = [...currentValue];
      updatedValue[0] = newValue; // For single-value sliders, always update index 0
      updateValue(updatedValue);

      // Trigger glow on track click
      if (showGlow) {
        setGlowIndex(0);
        setTimeout(() => setGlowIndex(null), 700);
      }

      // Show neon glow on interaction
      setIsInteracting(true);
      setTimeout(() => setIsInteracting(false), 300);
    }, [disabled, currentValue, updateValue, getValueFromPercentage, orientation, showGlow]);

    const handleMouseMove = useCallback((event: MouseEvent) => {
      if (!isDragging || !sliderRef.current) return;

      const rect = sliderRef.current.getBoundingClientRect();
      const percentage = orientation === "horizontal"
        ? ((event.clientX - rect.left) / rect.width) * 100
        : ((rect.bottom - event.clientY) / rect.height) * 100;

      const clampedPercentage = Math.max(0, Math.min(100, percentage));
      const newValue = getValueFromPercentage(clampedPercentage);

      const updatedValue = [...currentValue];
      updatedValue[dragIndex] = newValue;
      updateValue(updatedValue);
    }, [isDragging, dragIndex, currentValue, updateValue, getValueFromPercentage, orientation]);

    const handleMouseUp = useCallback(() => {
      setIsDragging(false);
      // Delay hiding tooltip slightly to avoid flickering
      if (showTooltip !== false) {
        setTimeout(() => setShowTooltipState(false), 100);
      }
      // Reset glow after animation completes
      if (showGlow) {
        setTimeout(() => setGlowIndex(null), 700);
      }
      // Delay hiding neon glow for smooth transition
      setTimeout(() => setIsInteracting(false), 300);
    }, [showTooltip, showGlow]);

    useEffect(() => {
      if (isDragging) {
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        return () => {
          document.removeEventListener('mousemove', handleMouseMove);
          document.removeEventListener('mouseup', handleMouseUp);
        };
      }
    }, [isDragging, handleMouseMove, handleMouseUp]);

    const handleKeyDown = useCallback((event: React.KeyboardEvent, index: number) => {
      if (disabled) return;

      const updatedValue = [...currentValue];
      let newValue = updatedValue[index];

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowUp':
          event.preventDefault();
          newValue = Math.min(max, newValue + step);
          break;
        case 'ArrowLeft':
        case 'ArrowDown':
          event.preventDefault();
          newValue = Math.max(min, newValue - step);
          break;
        case 'Home':
          event.preventDefault();
          newValue = min;
          break;
        case 'End':
          event.preventDefault();
          newValue = max;
          break;
        default:
          return;
      }

      updatedValue[index] = newValue;
      updateValue(updatedValue);

      // Trigger glow on keyboard interaction
      if (showGlow) {
        setGlowIndex(index);
        setTimeout(() => setGlowIndex(null), 700);
      }

      // Show neon glow on keyboard interaction
      setIsInteracting(true);
      setTimeout(() => setIsInteracting(false), 300);
    }, [disabled, currentValue, min, max, step, updateValue, showGlow]);

    const minPercentage = Math.min(...currentValue.map(getPercentage));
    const maxPercentage = Math.max(...currentValue.map(getPercentage));

    // Rating variant - show stars instead of slider track (based on react-simple-star-rating)
    if (variant === "rating") {
      // Default to allowHalf and showTooltip for rating variant
      // If not explicitly set, default to true for rating variant
      const ratingAllowHalf = allowHalf !== undefined ? allowHalf : true;
      const ratingShowTooltip = showTooltip !== undefined ? showTooltip : true;

      const initialValue = currentValue[0] || 0;
      const iconsCount = maxRating;
      const totalIcons = ratingAllowHalf ? iconsCount * 2 : iconsCount;
      const ratingRef = useRef<HTMLSpanElement>(null);

      // State management (simplified reducer pattern)
      const [ratingState, setRatingState] = useState<{
        ratingValue: number | null;
        hoverValue: number | null;
        hoverIndex: number;
        valueIndex: number;
      }>({
        hoverIndex: 0,
        valueIndex: 0,
        ratingValue: initialValue,
        hoverValue: null
      });

      // Convert local rating value to percentage
      const localRating = useMemo(() => {
        if (initialValue > totalIcons) return 0;
        if (!ratingAllowHalf && Math.floor(initialValue) !== initialValue) {
          return Math.ceil(initialValue) * 2 * 10;
        }
        return Math.round((initialValue / iconsCount) * 100);
      }, [ratingAllowHalf, initialValue, iconsCount, totalIcons]);

      const localRatingIndex = useMemo(() => (ratingAllowHalf ? initialValue * 2 - 1 : initialValue - 1) || 0, [
        ratingAllowHalf,
        initialValue
      ]);

      const renderValue = useCallback(
        (value: number) => (iconsCount % 2 !== 0 ? value / 2 / 10 : (value * iconsCount) / 100),
        [iconsCount]
      );

      const handlePointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
        if (disabled) return;

        const { clientX, currentTarget } = event;
        // Get main span element position and width (first child is empty icons)
        const emptyIconsElement = currentTarget.children[0] as HTMLElement;
        if (!emptyIconsElement) return;

        const { left, width } = emptyIconsElement.getBoundingClientRect();
        const positionX = clientX - left;

        // Get current pointer position while moves over the icons
        let currentValue = totalIcons;
        const iconWidth = Math.round(width / totalIcons);

        for (let i = 0; i <= totalIcons; i = i + 1) {
          if (positionX <= iconWidth * i) {
            if (i === 0 && positionX < iconWidth) currentValue = 0;
            else currentValue = i;
            break;
          }
        }

        const index = currentValue - 1;

        if (currentValue > 0) {
          // Set value and index state
          const percentage = (currentValue * 100) / totalIcons;
          setRatingState(prev => ({
            ...prev,
            hoverValue: percentage,
            hoverIndex: index
          }));

          // Show tooltip on hover if enabled
          if (ratingShowTooltip) {
            setShowRatingTooltip(true);
          }
        }
      };

      const handleClick = () => {
        if (disabled || !ratingState.hoverValue) return;

        // Convert percentage back to rating value and update
        const newValue = ratingAllowHalf
          ? (Math.round((ratingState.hoverValue / 100) * totalIcons) / 2)
          : Math.round((ratingState.hoverValue / 100) * iconsCount);

        setRatingState(prev => ({
          ...prev,
          valueIndex: prev.hoverIndex,
          ratingValue: prev.hoverValue
        }));

        updateValue([newValue]);
      };

      const handlePointerLeave = () => {
        setRatingState(prev => ({
          ...prev,
          hoverIndex: 0,
          hoverValue: null
        }));

        // Hide tooltip on leave if enabled
        if (ratingShowTooltip) {
          setTimeout(() => setShowRatingTooltip(false), 100);
        }
      };

      const valuePercentage = useMemo(() => {
        return (ratingState.hoverValue !== null && ratingState.hoverValue) ||
               (ratingState.ratingValue !== null && ratingState.ratingValue) ||
               localRating;
      }, [ratingState.hoverValue, ratingState.ratingValue, localRating]);

      // Calculate current rating value for tooltip
      const currentRatingValue = useMemo(() => {
        if (ratingState.hoverValue !== null) {
          return ratingAllowHalf
            ? (Math.round((ratingState.hoverValue / 100) * totalIcons) / 2)
            : Math.round((ratingState.hoverValue / 100) * iconsCount);
        }
        if (ratingState.ratingValue !== null) {
          return ratingAllowHalf
            ? (Math.round((ratingState.ratingValue / 100) * totalIcons) / 2)
            : Math.round((ratingState.ratingValue / 100) * iconsCount);
        }
        return initialValue;
      }, [ratingState.hoverValue, ratingState.ratingValue, initialValue, ratingAllowHalf, totalIcons, iconsCount]);

      // Tooltip state for rating variant
      const [showRatingTooltip, setShowRatingTooltip] = useState(false);

      // Star SVG component
      const StarSVG = ({ className }: { className?: string }) => (
        <svg
          viewBox="0 0 576 512"
          className={cn("h-6 w-6", className)}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path>
        </svg>
      );

      const ratingContent = (
        <span
          ref={ref}
          className={cn(
            "slider-rating-wrapper",
            disabled && "opacity-50",
            !disabled && "cursor-pointer",
            className
          )}
          {...props}
        >
            <span
              ref={ratingRef}
              className="slider-rating-main"
              style={{
                cursor: disabled ? '' : 'pointer',
              }}
              onPointerMove={disabled ? undefined : handlePointerMove}
              onPointerLeave={disabled ? undefined : handlePointerLeave}
              onClick={disabled ? undefined : handleClick}
              aria-hidden='true'
            >
              {/* Empty stars layer */}
              <span className="slider-rating-empty-icons">
                {Array.from({ length: iconsCount }, (_, index) => (
                  <StarSVG key={index} className="slider-rating-star-empty" />
                ))}
              </span>

              {/* Filled stars layer - clipped by width */}
              <span
                className="slider-rating-filled-icons"
                style={{
                  left: 0,
                  transition: 'width 0.2s ease',
                  width: `${valuePercentage}%`,
                }}
              >
                {Array.from({ length: iconsCount }, (_, index) => (
                  <StarSVG key={index} className="slider-rating-star-filled" />
                ))}
              </span>
            </span>
          </span>
      );

      // Wrap with tooltip if enabled
      if (ratingShowTooltip) {
        return (
          <>
            <style>{sliderRatingStyles}</style>
            <Tooltip
              open={showRatingTooltip}
              onOpenChange={setShowRatingTooltip}
            >
              <TooltipTrigger asChild>
                {ratingContent}
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={8}>
                {tooltipContent ? tooltipContent(currentRatingValue) : `${currentRatingValue} ${currentRatingValue === 1 ? 'star' : 'stars'}`}
              </TooltipContent>
            </Tooltip>
          </>
        );
      }

      return (
        <>
          <style>{sliderRatingStyles}</style>
          {ratingContent}
        </>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex touch-none select-none items-center w-full",
          orientation === "vertical" && "h-full w-6 flex-col",
          className
        )}
        {...props}
      >
        <div
          ref={sliderRef}
          className={cn(
            "relative grow overflow-hidden rounded-full cursor-pointer",
            variant === "neon" && isInteracting ? "slider-neon-track" : "bg-secondary border border-border",
            orientation === "horizontal" ? "h-2 w-full" : "h-full w-2"
          )}
          onClick={handleTrackClick}
        >
          <div
            className={cn(
              "absolute h-full",
              variant === "neon" && isInteracting ? "slider-neon-range" : "bg-primary",
              orientation === "horizontal"
                ? `left-[${minPercentage}%] w-[${maxPercentage - minPercentage}%]`
                : `bottom-[${minPercentage}%] h-[${maxPercentage - minPercentage}%]`
            )}
            style={{
              [orientation === "horizontal" ? "left" : "bottom"]: `${minPercentage}%`,
              [orientation === "horizontal" ? "width" : "height"]: `${maxPercentage - minPercentage}%`,
            }}
          />
        </div>
        {currentValue.map((val, index) => {
          // Show tooltip during drag
          const shouldShowTooltip = showTooltip !== false && isDragging && dragIndex === index;

          const thumb = (
            <div
              key={index}
              className={cn(
                "absolute block h-5 w-5 rounded-full border-2 z-10",
                variant === "neon" && isInteracting
                  ? "border-primary bg-background slider-neon-thumb"
                  : "border-primary bg-background shadow-md",
                "hover:scale-110 hover:shadow-lg",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "disabled:pointer-events-none disabled:opacity-50",
                !isDragging && "transition-all duration-150",
                showGlow && glowIndex === index && "slider-glow",
                orientation === "horizontal"
                  ? "top-1/2 -translate-y-1/2"
                  : "left-1/2 -translate-x-1/2",
                thumbClassName
              )}
              style={{
                [orientation === "horizontal" ? "left" : "bottom"]: `${Math.max(0, Math.min(100, getPercentage(val)))}%`,
                transform: orientation === "horizontal"
                  ? `translateX(-50%) translateY(-50%)`
                  : `translateX(-50%) translateY(50%)`,
              }}
              tabIndex={disabled ? -1 : 0}
              role="slider"
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={val}
              aria-disabled={disabled}
              onMouseDown={(e) => handleMouseDown(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          );

          if (showTooltip === false) return thumb;

          return (
            <Tooltip
              key={`tooltip-${index}`}
              open={shouldShowTooltip}
              onOpenChange={() => {}}
            >
              <TooltipTrigger asChild>{thumb}</TooltipTrigger>
              <TooltipContent
                key="content"
                side={orientation === "vertical" ? "right" : "top"}
                sideOffset={8}
              >
                {tooltipContent ? tooltipContent(val) : val}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    );
  }
);
Slider.displayName = "Slider";

export { Slider };
