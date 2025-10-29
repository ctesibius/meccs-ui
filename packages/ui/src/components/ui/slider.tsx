import * as React from "react";
import { useCallback, useRef, useState, useEffect } from "react";

import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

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
    showTooltip = false,
    tooltipContent,
    thumbClassName,
    ...props
  }, ref) => {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const [isDragging, setIsDragging] = useState(false);
    const [dragIndex, setDragIndex] = useState(0);
    const [showTooltipState, setShowTooltipState] = useState(false);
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
      if (showTooltip) {
        setShowTooltipState(true);
      }
    }, [disabled, showTooltip]);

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
    }, [disabled, currentValue, updateValue, getValueFromPercentage, orientation]);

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
      if (showTooltip) {
        setTimeout(() => setShowTooltipState(false), 100);
      }
    }, [showTooltip]);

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
    }, [disabled, currentValue, min, max, step, updateValue]);

    const minPercentage = Math.min(...currentValue.map(getPercentage));
    const maxPercentage = Math.max(...currentValue.map(getPercentage));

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
            "relative grow overflow-hidden rounded-full glass cursor-pointer",
            orientation === "horizontal" ? "h-2 w-full" : "h-full w-2"
          )}
          onClick={handleTrackClick}
        >
          <div
            className={cn(
              "absolute h-full bg-primary",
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
          const shouldShowTooltip = showTooltip && isDragging && dragIndex === index;

          const thumb = (
            <div
              key={index}
              className={cn(
                "absolute block h-5 w-5 rounded-full border border-primary glass ring-offset-background",
                "hover:border-[3px] hover:opacity-70",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "disabled:pointer-events-none disabled:opacity-50",
                !isDragging && "transition-all duration-150",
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

          if (!showTooltip) return thumb;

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
