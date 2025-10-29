import * as React from "react";
import { cn } from "@/lib/utils";

interface ColorSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  trackColor?: string;
  rangeColor?: string;
  thumbColor?: string;
  thumbFillColor?: string;
  thumbOutlineColor?: string;
  gradientBackground?: string;
  sliderType?: 'hue' | 'saturation' | 'lightness' | 'custom';
  currentHue?: number;
  currentChroma?: number;
}

const ColorSlider = React.forwardRef<
  HTMLDivElement,
  ColorSliderProps
>(({ className, trackColor, rangeColor, thumbColor, thumbFillColor, thumbOutlineColor, gradientBackground, sliderType = 'custom', currentHue, currentChroma, ...props }, ref) => {
  const sliderRef = React.useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent, index: number) => {
    if (props.disabled || !props.onValueChange || !props.value) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!sliderRef.current) return;

      const rect = sliderRef.current.getBoundingClientRect();
      const percentage = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const min = props.min || 0;
      const max = props.max || 100;
      const step = props.step || 1;
      const rawValue = min + percentage * (max - min);
      const steppedValue = Math.round(rawValue / step) * step;

      const newValue = [...props.value];
      newValue[index] = steppedValue;
      props.onValueChange(newValue);
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Generate gradient background based on slider type
  const getGradientBackground = () => {
    if (gradientBackground) return gradientBackground;

    switch (sliderType) {
      case 'hue':
        return 'linear-gradient(to right, hsl(0,100%,50%), hsl(60,100%,50%), hsl(120,100%,50%), hsl(180,100%,50%), hsl(240,100%,50%), hsl(300,100%,50%), hsl(360,100%,50%))';
      case 'saturation':
        const hue = currentHue !== undefined ? currentHue : (props.value?.[0] || 0);
        return `linear-gradient(to right, hsl(${hue}, 0%, 50%), hsl(${hue}, 100%, 50%))`;
      case 'lightness':
        const lightnessHue = currentHue !== undefined ? currentHue : (props.value?.[0] || 0);
        return `linear-gradient(to right, hsl(${lightnessHue}, 100%, 0%), hsl(${lightnessHue}, 100%, 100%))`;
      default:
        return rangeColor || 'oklch(var(--primary))';
    }
  };

  const trackBg = sliderType !== 'custom' ? getGradientBackground() : undefined;

  return (
    <div
      ref={sliderRef}
      className={cn("relative flex touch-none select-none items-center", className)}
    >
      <div
        className="relative grow overflow-hidden rounded-full cursor-pointer"
        style={{
          backgroundColor: trackColor || 'oklch(var(--secondary))',
          background: trackBg,
          height: '0.5rem',
        }}
        onClick={(e) => {
          if (props.disabled || !props.onValueChange || !props.value || !sliderRef.current) return;
          const rect = sliderRef.current.getBoundingClientRect();
          const percentage = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          const min = props.min || 0;
          const max = props.max || 100;
          const step = props.step || 1;
          const rawValue = min + percentage * (max - min);
          const steppedValue = Math.round(rawValue / step) * step;
          const newValue = [...props.value];
          newValue[0] = steppedValue;
          props.onValueChange(newValue);
        }}
      >
        <div
          className="absolute h-full bg-primary"
          style={{
            backgroundColor: sliderType === 'custom' ? rangeColor : 'transparent',
          }}
        />
      </div>
      {(props.value || [0]).map((val, index) => {
        const min = props.min || 0;
        const max = props.max || 100;
        const percentage = ((val - min) / (max - min)) * 100;

        return (
          <div
            key={index}
            className="absolute block h-5 w-5 rounded-full border-2 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 top-1/2"
            style={{
              left: `${Math.max(0, Math.min(100, percentage))}%`,
              transform: 'translateX(-50%) translateY(-50%)',
              borderColor: thumbOutlineColor || thumbColor || 'oklch(var(--primary))',
              backgroundColor: thumbFillColor || (thumbColor ? `${thumbColor}20` : 'oklch(var(--background))'),
            }}
            tabIndex={props.disabled ? -1 : 0}
            role="slider"
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={val}
            aria-disabled={props.disabled}
            onMouseDown={(e) => {
              e.preventDefault();
              handleMouseDown(e, index);
            }}
          />
        );
      })}
    </div>
  );
});
ColorSlider.displayName = "ColorSlider";

export { ColorSlider };
