import * as React from "react";
import { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Avatar Enhanced Styles (component-specific)
const avatarEnhancedStyles = `
  /* Enhanced Avatar - Button-like effects */
  .avatar-enhanced {
    position: relative;
    box-shadow:
      0 0 0 2px rgba(255, 255, 255, 0.3),
      0 0 0 3px rgba(255, 255, 255, 0.1),
      0 2px 4px rgba(0, 0, 0, 0.15),
      0 0 8px rgba(0, 0, 0, 0.1),
      0 1px 0 0 rgba(255, 255, 255, 0.15) inset;
    border: 1.5px solid rgba(255, 255, 255, 0.2);
  }

  .avatar-enhanced::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0.15), transparent);
    pointer-events: none;
    z-index: 1;
  }

  .avatar-enhanced:hover {
    box-shadow:
      0 0 0 2px rgba(255, 255, 255, 0.4),
      0 0 0 3px rgba(255, 255, 255, 0.15),
      0 4px 8px rgba(0, 0, 0, 0.2),
      0 0 12px rgba(0, 0, 0, 0.15),
      0 1px 0 0 rgba(255, 255, 255, 0.2) inset;
    transform: scale(1.05) translateY(-1px);
  }

  .avatar-image {
    position: relative;
    z-index: 0;
  }
`;

const avatarVariants = cva(
  "relative flex shrink-0 overflow-hidden rounded-full transition-[box-shadow,transform] duration-150 ease-in-out",
  {
    variants: {
      variant: {
        default: "",
        enhanced: "avatar-enhanced",
      },
      size: {
        sm: "h-6 w-6",
        default: "h-10 w-10",
        lg: "h-14 w-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, variant, size, ...props }, ref) => (
    <>
      <style>{avatarEnhancedStyles}</style>
      <div
        ref={ref}
        className={cn(avatarVariants({ variant, size }), className)}
        {...props}
      />
    </>
  )
);
Avatar.displayName = "Avatar";

interface AvatarImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {}

const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
  ({ className, src, alt, ...props }, ref) => {
    const [imageError, setImageError] = useState(false);

    if (imageError || !src) {
      return null;
    }

    return (
      <img
        ref={ref}
        className={cn(
          "aspect-square h-full w-full object-cover",
          "avatar-image",
          className
        )}
        src={src}
        alt={alt}
        onError={() => setImageError(true)}
        {...props}
      />
    );
  }
);
AvatarImage.displayName = "AvatarImage";

interface AvatarFallbackProps extends React.HTMLAttributes<HTMLDivElement> {}

const AvatarFallback = React.forwardRef<HTMLDivElement, AvatarFallbackProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium",
        className
      )}
      {...props}
    />
  )
);
AvatarFallback.displayName = "AvatarFallback";

interface AvatarGroupItem {
  src?: string;
  alt?: string;
  fallback: string;
}

interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  avatars: AvatarGroupItem[];
  maxCount?: number;
  size?: "sm" | "default" | "lg";
  variant?: "default" | "enhanced";
  className?: string;
}

const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ avatars, maxCount, size = "default", variant = "default", className, ...props }, ref) => {
    const displayCount = maxCount ? Math.min(avatars.length, maxCount) : avatars.length;
    const remainingCount = maxCount && avatars.length > maxCount ? avatars.length - maxCount : 0;
    const avatarsToShow = avatars.slice(0, displayCount);

    const sizeClasses = {
      sm: "h-6 w-6 border-[1.5px] -ml-1.5 first:ml-0",
      default: "h-10 w-10 border-2 -ml-2 first:ml-0",
      lg: "h-14 w-14 border-2 -ml-2 first:ml-0",
    };

    const textSizeClasses = {
      sm: "text-[10px]",
      default: "text-xs",
      lg: "text-sm",
    };

    return (
      <div
        ref={ref}
        className={cn("flex items-center", className)}
        {...props}
      >
        {avatarsToShow.map((avatar, index) => (
          <Avatar
            key={index}
            size={size}
            variant={variant}
            className={cn(
              sizeClasses[size],
              "border-background"
            )}
          >
            {avatar.src && (
              <AvatarImage src={avatar.src} alt={avatar.alt || avatar.fallback} />
            )}
            <AvatarFallback>{avatar.fallback}</AvatarFallback>
          </Avatar>
        ))}
        {remainingCount > 0 && (
          <Avatar
            size={size}
            variant={variant}
            className={cn(
              sizeClasses[size],
              "border-background bg-muted"
            )}
          >
            <AvatarFallback className={cn(textSizeClasses[size], "font-semibold")}>
              +{remainingCount}
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    );
  }
);
AvatarGroup.displayName = "AvatarGroup";

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, avatarVariants };