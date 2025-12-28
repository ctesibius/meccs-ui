import * as React from "react";
import { cn } from "@/lib/utils";

// Switch-specific styles - component-level CSS
// Uses design system CSS variables from index.css, with component-specific customizations
const switchStyles = `
  @supports (-webkit-appearance: none) or (-moz-appearance: none) {
    .switch-component {
      /* Map design system tokens to switch-specific variables */
      --switch-active: var(--primary);
      --switch-active-inner: var(--primary-foreground);
      --switch-focus: 2px color-mix(in oklch, var(--primary) 30%, transparent);
      --switch-border: var(--border);
      --switch-border-hover: var(--primary);
      --switch-background: var(--input);
      --switch-thumb-unchecked: var(--background);
      --switch-disabled: var(--muted);
      --switch-disabled-inner: color-mix(in oklch, var(--muted) 60%, transparent);

      -webkit-appearance: none;
      -moz-appearance: none;
      height: 21px;
      width: 38px;
      outline: none;
      display: inline-block;
      vertical-align: top;
      position: relative;
      margin: 0;
      cursor: pointer;
      border: 1px solid var(--bc, var(--switch-border));
      background: var(--b, var(--switch-background));
      border-radius: 11px;
      transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.2s ease;
    }

    .switch-component:after {
      content: "";
      display: block;
      left: 2px;
      top: 50%;
      transform: translateY(-50%) translateX(var(--x, 0));
      position: absolute;
      border-radius: 50%;
      width: 17px;
      height: 17px;
      background: var(--ab, var(--switch-border));
      transition: transform var(--d-t, 0.3s) var(--d-t-e, ease), background 0.3s ease, opacity 0.2s ease;
    }

    .switch-component[data-state="checked"] {
      --b: var(--switch-active);
      --bc: var(--switch-active);
      --ab: var(--switch-active-inner);
      /* Switch width: 38px, thumb: 17px, padding: 2px each side */
      /* Checked position: 38px - 17px - 2px = 19px from left */
      /* Translation from initial 2px: 19px - 2px = 17px */
      --x: 17px;
      --d-t: 0.6s;
      --d-t-e: cubic-bezier(0.2, 0.85, 0.32, 1.2);
    }

    .switch-component[data-state="unchecked"] {
      --ab: var(--switch-thumb-unchecked);
    }

    .switch-component:disabled {
      --b: var(--switch-disabled);
      cursor: not-allowed;
      opacity: 0.6;
    }

    .switch-component:disabled[data-state="checked"] {
      --b: var(--switch-disabled-inner);
      --bc: var(--switch-border);
    }

    .switch-component:hover:not([data-state="checked"]):not(:disabled) {
      --bc: var(--switch-border-hover);
    }

    .switch-component:focus-visible {
      box-shadow: 0 0 0 var(--switch-focus);
      outline: none;
    }

    .switch-component:disabled:not([data-state="checked"]):after {
      opacity: 0.4;
    }
  }
`;

interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, checked, defaultChecked = false, onCheckedChange, onClick, disabled, ...props }, ref) => {
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : internalChecked;

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      const newChecked = !isChecked;
      if (!isControlled) {
        setInternalChecked(newChecked);
      }
      onCheckedChange?.(newChecked);
      onClick?.(event);
    };

    return (
      <>
        <style>{switchStyles}</style>
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-disabled={disabled}
          data-state={isChecked ? "checked" : "unchecked"}
          className={cn("switch-component", className)}
          onClick={handleClick}
          disabled={disabled}
          {...props}
        />
      </>
    );
  }
);
Switch.displayName = "Switch";

export { Switch };
