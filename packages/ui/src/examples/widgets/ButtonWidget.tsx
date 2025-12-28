/**
 * Button Widget Adapter for Low-Code Builders
 *
 * Simple example showing how to adapt basic components for low-code builders.
 * This demonstrates the pattern for components that don't need complex prop conversion.
 */

import React, { useCallback } from 'react';
import { Button, ButtonProps } from '../../components/ui/button';

/**
 * Widget properties interface (JSON-serializable)
 */
export interface ButtonWidgetProperties {
  label?: string;
  variant?: 'default' | 'destructive' | 'success' | 'warning' | 'info' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  disabled?: boolean;
  isLoading?: boolean;
  icon?: string; // Icon name from lucide-react (e.g., "Save", "Delete")
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * Widget events interface
 */
export interface ButtonWidgetEvents {
  onClick?: string; // Event name
  onFocus?: string;
  onBlur?: string;
}

/**
 * Widget component props
 */
export interface ButtonWidgetProps {
  id: string;
  type: string;
  properties: ButtonWidgetProperties;
  styles?: Record<string, any>;
  events?: ButtonWidgetEvents;
  fireEvent?: (eventName: string, data?: any) => void;
  setExposedVariable?: (key: string, value: any) => void;
  className?: string;
}

/**
 * Map icon name string to React component
 * In a real implementation, you'd have a proper icon registry
 */
function getIconComponent(iconName?: string): React.ReactNode {
  if (!iconName) return null;

  // This is a simplified example - in production, use a proper icon registry
  // For now, we'll just return null and let the builder handle icon rendering
  // or use a library like react-icons or lucide-react with a mapping
  return null;
}

/**
 * Button Widget Component
 *
 * Usage in low-code builder:
 * ```json
 * {
 *   "type": "button",
 *   "properties": {
 *     "label": "Click Me",
 *     "variant": "primary",
 *     "size": "default",
 *     "disabled": false
 *   },
 *   "events": {
 *     "onClick": "handleButtonClick"
 *   }
 * }
 * ```
 */
export function ButtonWidget({
  properties,
  events,
  fireEvent,
  setExposedVariable,
  className,
}: ButtonWidgetProps) {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (setExposedVariable) {
        setExposedVariable('lastClick', {
          timestamp: new Date().toISOString(),
          event: e,
        });
      }
      if (events?.onClick && fireEvent) {
        fireEvent(events.onClick, {
          timestamp: new Date().toISOString(),
        });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleFocus = useCallback(() => {
    if (setExposedVariable) {
      setExposedVariable('isFocused', true);
    }
    if (events?.onFocus && fireEvent) {
      fireEvent(events.onFocus);
    }
  }, [events, fireEvent, setExposedVariable]);

  const handleBlur = useCallback(() => {
    if (setExposedVariable) {
      setExposedVariable('isFocused', false);
    }
    if (events?.onBlur && fireEvent) {
      fireEvent(events.onBlur);
    }
  }, [events, fireEvent, setExposedVariable]);

  const iconComponent = getIconComponent(properties.icon);
  const leftIcon = properties.iconPosition !== 'right' ? iconComponent : null;
  const rightIcon = properties.iconPosition === 'right' ? iconComponent : null;

  return (
    <Button
      variant={properties.variant || 'default'}
      size={properties.size || 'default'}
      disabled={properties.disabled || false}
      isLoading={properties.isLoading || false}
      leftIcon={leftIcon}
      rightIcon={rightIcon}
      type={properties.type || 'button'}
      onClick={handleClick}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={className}
      style={properties.fullWidth ? { width: '100%' } : undefined}
    >
      {properties.label || 'Button'}
    </Button>
  );
}

