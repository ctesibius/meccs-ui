import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const badgeVariants = cva(
  "inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "",
        secondary: "",
        destructive: "",
        success: "",
        warning: "",
        info: "",
        accent: "",
        outline: "",
      },
      shape: {
        default: "rounded-md",
        pill: "rounded-full",
      },
      style: {
        solid: "",
        outline: "",
        subtle: "ring-1 ring-inset",
        glow: "ring-1 ring-inset",
        flat: "",
      },
    },
    compoundVariants: [
      // Solid style variants (with button-like styling: gradient, shadows, glow)
      {
        variant: "default",
        style: "solid",
        className: [
          "border-primary bg-primary text-primary-foreground",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-primary/90 hover:border-primary/90",
          "focus:bg-primary/80 focus:border-primary/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--primary)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "secondary",
        style: "solid",
        className: [
          "border-secondary bg-secondary text-secondary-foreground",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-secondary/90 hover:border-secondary/90",
          "focus:bg-secondary/80 focus:border-secondary/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--secondary)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "destructive",
        style: "solid",
        className: [
          "border-destructive bg-destructive text-destructive-foreground",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-destructive/90 hover:border-destructive/90",
          "focus:bg-destructive/80 focus:border-destructive/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--destructive)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "success",
        style: "solid",
        className: [
          "border-success bg-success text-success-foreground",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-success/90 hover:border-success/90",
          "focus:bg-success/80 focus:border-success/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--success)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "warning",
        style: "solid",
        className: [
          "border-warning bg-warning text-warning-foreground",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-warning/90 hover:border-warning/90",
          "focus:bg-warning/80 focus:border-warning/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--warning)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "info",
        style: "solid",
        className: [
          "border-info bg-info text-info-foreground",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-info/90 hover:border-info/90",
          "focus:bg-info/80 focus:border-info/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--info)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "accent",
        style: "solid",
        className: [
          "border-accent bg-accent text-accent-foreground",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-accent/90 hover:border-accent/90",
          "focus:bg-accent/80 focus:border-accent/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--accent)_50%,transparent)]",
        ].join(" "),
      },
      // Outline style variants
      {
        variant: "default",
        style: "outline",
        className: "border-primary text-primary bg-transparent hover:bg-primary/10",
      },
      {
        variant: "secondary",
        style: "outline",
        className: "badge-secondary-outline border-secondary/80 text-foreground/90 bg-transparent hover:bg-secondary/10",
      },
      {
        variant: "destructive",
        style: "outline",
        className: "border-destructive text-destructive bg-transparent hover:bg-destructive/10",
      },
      {
        variant: "success",
        style: "outline",
        className: "border-success text-success bg-transparent hover:bg-success/10",
      },
      {
        variant: "warning",
        style: "outline",
        className: "border-warning text-warning bg-transparent hover:bg-warning/10",
      },
      {
        variant: "info",
        style: "outline",
        className: "border-info text-info bg-transparent hover:bg-info/10",
      },
      {
        variant: "accent",
        style: "outline",
        className: "border-accent text-accent bg-transparent hover:bg-accent/10",
      },
      {
        variant: "outline",
        style: "outline",
        className: "text-foreground border-border bg-transparent hover:bg-muted",
      },
      // Subtle style variants (inspired by tremor - light background with ring)
      {
        variant: "default",
        style: "subtle",
        className: "bg-primary/10 text-primary ring-primary/30 border-transparent dark:bg-primary/20",
      },
      {
        variant: "secondary",
        style: "subtle",
        className: "bg-secondary/10 text-secondary-foreground ring-secondary/30 border-transparent dark:bg-secondary/20",
      },
      {
        variant: "destructive",
        style: "subtle",
        className: "bg-destructive/10 text-destructive ring-destructive/30 border-transparent dark:bg-destructive/20",
      },
      {
        variant: "success",
        style: "subtle",
        className: "bg-success/10 text-success ring-success/30 border-transparent dark:bg-success/20",
      },
      {
        variant: "warning",
        style: "subtle",
        className: "bg-warning/10 text-warning ring-warning/30 border-transparent dark:bg-warning/20",
      },
      {
        variant: "info",
        style: "subtle",
        className: "bg-info/10 text-info ring-info/30 border-transparent dark:bg-info/20",
      },
      {
        variant: "accent",
        style: "subtle",
        className: "bg-accent/10 text-accent ring-accent/30 border-transparent dark:bg-accent/20",
      },
      {
        variant: "outline",
        style: "subtle",
        className: "bg-muted text-muted-foreground ring-border/30 border-transparent",
      },
      // Glow style variants (inspired by tremor badge-12 and badge-13 - with shadow and ring effects)
      {
        variant: "default",
        style: "glow",
        className: "bg-primary/10 text-primary shadow-sm shadow-primary/20 ring-primary/20 border-transparent dark:bg-primary/20 dark:ring-primary/30",
      },
      {
        variant: "secondary",
        style: "glow",
        className: "bg-secondary/10 text-secondary-foreground shadow-sm shadow-secondary/20 ring-secondary/20 border-transparent dark:bg-secondary/20 dark:ring-secondary/30",
      },
      {
        variant: "destructive",
        style: "glow",
        className: "bg-destructive/10 text-destructive shadow-sm shadow-destructive/20 ring-destructive/20 border-transparent dark:bg-destructive/20 dark:ring-destructive/30",
      },
      {
        variant: "success",
        style: "glow",
        className: "bg-success/10 text-success shadow-sm shadow-success/20 ring-success/20 border-transparent dark:bg-success/20 dark:ring-success/30",
      },
      {
        variant: "warning",
        style: "glow",
        className: "bg-warning/10 text-warning shadow-sm shadow-warning/20 ring-warning/20 border-transparent dark:bg-warning/20 dark:ring-warning/30",
      },
      {
        variant: "info",
        style: "glow",
        className: "bg-info/10 text-info shadow-sm shadow-info/20 ring-info/20 border-transparent dark:bg-info/20 dark:ring-info/30",
      },
      {
        variant: "accent",
        style: "glow",
        className: "badge-accent-glow bg-accent/20 text-accent shadow-sm shadow-accent/30 ring-accent/30 border-transparent dark:bg-accent/10 dark:text-accent dark:ring-accent/20 dark:shadow-accent/20",
      },
      {
        variant: "outline",
        style: "glow",
        className: "bg-muted text-muted-foreground shadow-sm shadow-foreground/5 ring-border/20 border-transparent dark:shadow-foreground/10 dark:ring-border/30",
      },
      // Flat style variants (50% transparent background, no gradient, border with shadow and dark effect)
      {
        variant: "default",
        style: "flat",
        className: [
          "border-primary bg-primary/50 text-primary-foreground",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)_inset]",
          "border-[color-mix(in_oklch,var(--primary)_80%,oklch(0_0_0))]",
          "hover:bg-primary/60 hover:border-primary/90",
          "focus:bg-primary/70 focus:border-primary focus:shadow-[0_1px_2px_0_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.1)_inset,0_0_0_0.2rem_color-mix(in_oklch,var(--primary)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "secondary",
        style: "flat",
        className: [
          "border-secondary bg-secondary/50 text-secondary-foreground",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)_inset]",
          "border-[color-mix(in_oklch,var(--secondary)_80%,oklch(0_0_0))]",
          "hover:bg-secondary/60 hover:border-secondary/90",
          "focus:bg-secondary/70 focus:border-secondary focus:shadow-[0_1px_2px_0_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.1)_inset,0_0_0_0.2rem_color-mix(in_oklch,var(--secondary)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "destructive",
        style: "flat",
        className: [
          "border-destructive bg-destructive/50 text-destructive-foreground",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)_inset]",
          "border-[color-mix(in_oklch,var(--destructive)_80%,oklch(0_0_0))]",
          "hover:bg-destructive/60 hover:border-destructive/90",
          "focus:bg-destructive/70 focus:border-destructive focus:shadow-[0_1px_2px_0_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.1)_inset,0_0_0_0.2rem_color-mix(in_oklch,var(--destructive)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "success",
        style: "flat",
        className: [
          "border-success bg-success/50 text-success-foreground",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)_inset]",
          "border-[color-mix(in_oklch,var(--success)_80%,oklch(0_0_0))]",
          "hover:bg-success/60 hover:border-success/90",
          "focus:bg-success/70 focus:border-success focus:shadow-[0_1px_2px_0_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.1)_inset,0_0_0_0.2rem_color-mix(in_oklch,var(--success)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "warning",
        style: "flat",
        className: [
          "border-warning bg-warning/50 text-warning-foreground",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)_inset]",
          "border-[color-mix(in_oklch,var(--warning)_80%,oklch(0_0_0))]",
          "hover:bg-warning/60 hover:border-warning/90",
          "focus:bg-warning/70 focus:border-warning focus:shadow-[0_1px_2px_0_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.1)_inset,0_0_0_0.2rem_color-mix(in_oklch,var(--warning)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "info",
        style: "flat",
        className: [
          "border-info bg-info/50 text-info-foreground",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)_inset]",
          "border-[color-mix(in_oklch,var(--info)_80%,oklch(0_0_0))]",
          "hover:bg-info/60 hover:border-info/90",
          "focus:bg-info/70 focus:border-info focus:shadow-[0_1px_2px_0_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.1)_inset,0_0_0_0.2rem_color-mix(in_oklch,var(--info)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "accent",
        style: "flat",
        className: [
          "border-accent bg-accent/50 text-accent-foreground",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)_inset]",
          "border-[color-mix(in_oklch,var(--accent)_80%,oklch(0_0_0))]",
          "hover:bg-accent/60 hover:border-accent/90",
          "focus:bg-accent/70 focus:border-accent focus:shadow-[0_1px_2px_0_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.1)_inset,0_0_0_0.2rem_color-mix(in_oklch,var(--accent)_50%,transparent)]",
        ].join(" "),
      },
      {
        variant: "outline",
        style: "flat",
        className: [
          "border-border bg-muted/50 text-foreground",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.05)_inset]",
          "border-[color-mix(in_oklch,var(--border)_80%,oklch(0_0_0))]",
          "hover:bg-muted/60 hover:border-border",
          "focus:bg-muted/70 focus:border-border focus:shadow-[0_1px_2px_0_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.1)_inset,0_0_0_0.2rem_color-mix(in_oklch,var(--border)_50%,transparent)]",
        ].join(" "),
      },
    ],
    defaultVariants: {
      variant: "default",
      shape: "default",
      style: "solid",
    },
  },
);

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'style'>,
    VariantProps<typeof badgeVariants> {
  disabled?: boolean;
  /**
   * Icon to display before the text. Can be:
   * - ReactNode (SVG component)
   * - string (URL for image)
   * - null/undefined (no icon)
   */
  icon?: React.ReactNode | string | null;
  /**
   * Image/avatar to display before the text. Can be:
   * - string (URL)
   * - ReactNode (Image component)
   * - null/undefined (no image)
   */
  image?: string | React.ReactNode | null;
  /**
   * Text content of the badge. If not provided, uses children.
   */
  text?: React.ReactNode;
  /**
   * Callback when remove button is clicked. If provided, shows a close button.
   */
  onRemove?: () => void;
  /**
   * Size of the icon/image in pixels. Default: 16px (w-4 h-4)
   */
  iconSize?: number;
  /**
   * Size of the image/avatar in pixels. Default: 20px (size-5)
   */
  imageSize?: number;
}

function Badge({
  className,
  variant,
  shape,
  style,
  icon,
  image,
  text,
  onRemove,
  iconSize = 16,
  imageSize = 20,
  children,
  ...props
}: BadgeProps) {
  const content = text !== undefined ? text : children;
  const hasIcon = icon !== null && icon !== undefined;
  const hasImage = image !== null && image !== undefined;
  const hasRemove = onRemove !== undefined;

  // Render icon
  const renderIcon = () => {
    if (!hasIcon) return null;

    if (typeof icon === 'string') {
      // URL - render as image
      return (
        <img
          src={icon}
          alt=""
          className={cn("shrink-0", shape === "pill" ? "rounded-full" : "rounded")}
          style={{ width: `${iconSize}px`, height: `${iconSize}px` }}
          aria-hidden="true"
        />
      );
    }

    // ReactNode (SVG component)
    return (
      <span
        className="shrink-0 flex items-center justify-center"
        style={{ width: `${iconSize}px`, height: `${iconSize}px` }}
        aria-hidden="true"
      >
        {icon}
      </span>
    );
  };

  // Render image/avatar using Avatar component
  const renderImage = () => {
    if (!hasImage) return null;

    // Use Avatar component for enhanced styling
    if (typeof image === 'string') {
      // Determine avatar size based on imageSize prop
      const avatarSize = imageSize <= 20 ? "sm" : imageSize >= 28 ? "lg" : "default";

      return (
        <Avatar
          variant="enhanced"
          size={avatarSize}
          className="shrink-0"
          style={{ width: `${imageSize}px`, height: `${imageSize}px` }}
        >
          <AvatarImage src={image} alt="" />
        </Avatar>
      );
    }

    // ReactNode (Image component) - wrap in Avatar for consistency
    return (
      <Avatar
        variant="enhanced"
        className="shrink-0"
        style={{ width: `${imageSize}px`, height: `${imageSize}px` }}
      >
        {image}
      </Avatar>
    );
  };

  return (
    <div
      className={cn(
        badgeVariants({ variant, shape, style }),
        "gap-1.5",
        hasIcon && !hasImage && "pl-2",
        hasImage && "pl-1 badge-with-avatar",
        hasRemove && "pr-1",
        props.disabled && "badge-disabled",
        className
      )}
      data-has-avatar={hasImage}
      {...props}
    >
      {renderImage()}
      {renderIcon()}
      {content && (
        <span className="flex-1">{content}</span>
      )}
      {hasRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className={cn(
            "badge-remove-button",
            "shrink-0 flex items-center justify-center rounded-full",
            "transition-all duration-150",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
            // More visible default styling
            "text-foreground/90 hover:text-foreground hover:bg-foreground/15",
            // Specific styling for secondary variant
            variant === "secondary" && "text-foreground/90 hover:text-foreground hover:bg-foreground/20"
          )}
          style={{ width: `${iconSize}px`, height: `${iconSize}px` }}
          aria-label="Remove"
        >
          <X className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      )}
    </div>
  );
}

export { Badge, badgeVariants };
