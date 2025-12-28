import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Checkbox Styles (component-specific)
const checkboxStyles = `
  /* Checkbox Animated Variant Styles (Square) */
  .checkbox-animated-label {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
  }

  .checkbox-animated-label::before {
    position: absolute;
    content: "";
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 45px;
    z-index: -1;
    transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    border-radius: 10px;
    border: 2px solid transparent;
    background-color: transparent;
  }

  .checkbox-animated-label:hover::before {
    transition: all 0.2s ease;
    background-color: var(--muted);
  }

  .checkbox-animated-label:has(input:checked)::before {
    background-color: var(--card);
    border-color: var(--primary);
    height: 50px;
  }

  .checkbox-animated-label:has(input:disabled)::before {
    opacity: 0.5;
  }

  .checkbox-animated-input {
    appearance: none;
    -webkit-appearance: none;
    width: 17px;
    height: 17px;
    border-radius: 4px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--card);
    border: 2px solid color-mix(in oklch, var(--foreground) 50%, var(--border));
    position: relative;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    transition: all 0.2s ease;
  }

  .checkbox-animated-input:hover:not(:checked):not(:disabled) {
    border-color: color-mix(in oklch, var(--foreground) 70%, var(--border));
  }

  .checkbox-animated-input:checked {
    background-color: var(--primary);
    border-color: var(--primary);
    animation: checkbox-pulse 0.7s forwards;
  }

  .checkbox-animated-input:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .checkbox-animated-input::before {
    content: "";
    width: 5px;
    height: 8px;
    border: 2px solid var(--primary-foreground);
    border-top: none;
    border-left: none;
    transform: rotate(45deg) scale(0);
    transition: all 0.2s cubic-bezier(0.165, 0.84, 0.44, 1);
    position: absolute;
    margin-top: -2px;
  }

  .checkbox-animated-input:checked::before {
    transform: rotate(45deg) scale(1);
  }

  @keyframes checkbox-pulse {
    0% {
      box-shadow: 0 0 0 0 color-mix(in oklch, var(--primary) 40%, transparent);
    }
    70% {
      box-shadow: 0 0 0 8px color-mix(in oklch, var(--primary) 0%, transparent);
    }
    100% {
      box-shadow: 0 0 0 0 color-mix(in oklch, var(--primary) 0%, transparent);
    }
  }

  .checkbox-animated-text {
    color: var(--foreground);
    user-select: none;
  }

  /* Round Checkbox with Gooey Animation */
  .checkbox-wrapper-round {
    position: relative;
  }

  .checkbox-wrapper-round > .checkbox-gooey-svg {
    position: absolute;
    top: -130%;
    left: -170%;
    width: 110px;
    pointer-events: none;
    opacity: 0;
  }

  .checkbox-wrapper-round * {
    box-sizing: border-box;
  }

  .checkbox-round-input {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    -webkit-tap-highlight-color: transparent;
    cursor: pointer;
    margin: 0;
    position: absolute;
    top: 0;
    left: 0;
    width: 24px;
    height: 24px;
    border: 2px solid color-mix(in oklch, var(--foreground) 50%, var(--border));
    border-radius: 50%;
    background: transparent;
    transition: border-color 0.2s ease;
  }

  .checkbox-round-input:hover:not(:checked):not(:disabled) {
    border-color: color-mix(in oklch, var(--foreground) 70%, var(--border));
  }

  .checkbox-round-input:focus {
    outline: 0;
    border-color: var(--primary);
  }

  .checkbox-round-input:checked {
    border-color: var(--primary);
  }

  .checkbox-round-input:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .cbx-round {
    width: 24px;
    height: 24px;
    position: relative;
  }

  .checkbox-round-label {
    width: 24px;
    height: 24px;
    background: none;
    border-radius: 50%;
    position: absolute;
    top: 0;
    left: 0;
    -webkit-filter: url("#goo-checkbox-round");
    filter: url("#goo-checkbox-round");
    transform: translate3d(0, 0, 0);
    pointer-events: none;
  }

  .checkbox-round-svg {
    position: absolute;
    top: 5px;
    left: 4px;
    z-index: 1;
    pointer-events: none;
  }

  .checkbox-round-path {
    stroke: var(--primary-foreground);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 19;
    stroke-dashoffset: 19;
    transition: stroke-dashoffset 0.3s ease;
    transition-delay: 0.2s;
  }

  .checkbox-round-input:checked + .checkbox-round-label {
    animation: checkbox-splash 0.6s ease forwards;
  }

  .checkbox-round-input:checked + .checkbox-round-label + .checkbox-round-svg .checkbox-round-path {
    stroke-dashoffset: 0;
  }

  @keyframes checkbox-splash {
    40% {
      background: var(--primary);
      box-shadow:
        0 -18px 0 -8px var(--primary),
        16px -8px 0 -8px var(--primary),
        16px 8px 0 -8px var(--primary),
        0 18px 0 -8px var(--primary),
        -16px 8px 0 -8px var(--primary),
        -16px -8px 0 -8px var(--primary);
    }
    100% {
      background: var(--primary);
      box-shadow:
        0 -36px 0 -10px transparent,
        32px -16px 0 -10px transparent,
        32px 16px 0 -10px transparent,
        0 36px 0 -10px transparent,
        -32px 16px 0 -10px transparent,
        -32px -16px 0 -10px transparent;
    }
  }
`;

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>, VariantProps<typeof checkboxVariants> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  children?: React.ReactNode;
}

const checkboxVariants = cva("", {
  variants: {
    variant: {
      square: "",
      round: "",
    },
  },
  defaultVariants: {
    variant: "square",
  },
});

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, checked, defaultChecked = false, onCheckedChange, onChange, variant = "square", children, ...props }, ref) => {
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : internalChecked;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const newChecked = event.target.checked;
      if (!isControlled) {
        setInternalChecked(newChecked);
      }
      onCheckedChange?.(newChecked);
      onChange?.(event);
    };

    // Square variant (default) with label wrapper
    if (variant === "square") {
      return (
        <>
          <style>{checkboxStyles}</style>
        <label
          className={cn(
            "checkbox-animated-label",
            "flex items-center gap-4",
            "px-5 py-0",
            "w-full h-[50px]",
            "cursor-pointer",
            "relative",
            props.disabled && "cursor-not-allowed opacity-50"
          )}
        >
          <input
            ref={ref}
            type="checkbox"
            checked={isChecked}
            onChange={handleChange}
            disabled={props.disabled}
            className="checkbox-animated-input"
            {...props}
          />
          {children && (
            <span className="checkbox-animated-text text-foreground">
              {children}
            </span>
          )}
        </label>
        </>
      );
    }

    // Round variant (circular checkbox with gooey animation)
    if (variant === "round") {
      const checkboxId = props.id || `checkbox-round-${Math.random().toString(36).substr(2, 9)}`;

      return (
        <>
          <style>{checkboxStyles}</style>
          <div className="checkbox-wrapper-round relative">
          <div className="cbx-round">
            <input
              ref={ref}
              id={checkboxId}
              type="checkbox"
              checked={isChecked}
              onChange={handleChange}
              className="checkbox-round-input"
              disabled={props.disabled}
              {...props}
            />
            <label htmlFor={checkboxId} className="checkbox-round-label"></label>
            <svg width="15" height="14" viewBox="0 0 15 14" fill="none" className="checkbox-round-svg">
              <path d="M2 8.36364L6.23077 12L13 2" className="checkbox-round-path"></path>
            </svg>
          </div>
          {/* Gooey filter SVG - only render once per page */}
          <svg xmlns="http://www.w3.org/2000/svg" version="1.1" className="checkbox-gooey-svg" aria-hidden="true">
            <defs>
              <filter id="goo-checkbox-round">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur"></feGaussianBlur>
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -7" result="goo"></feColorMatrix>
                <feBlend in="SourceGraphic" in2="goo"></feBlend>
              </filter>
            </defs>
          </svg>
        </div>
        </>
      );
    }

    // Fallback to square (should not reach here)
    return null;
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
