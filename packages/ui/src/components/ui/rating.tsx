/**
 * Rating Component
 *
 * A star rating component with half-star support and interactive/read-only modes.
 *
 * @example
 * ```tsx
 * <Rating
 *   value={rating}
 *   onValueChange={setRating}
 *   max={5}
 * />
 * ```
 */

"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "../../lib/utils";

export interface RatingProps {
    /**
     * Current rating value
     */
    value?: number;
    /**
     * Callback when rating changes
     */
    onValueChange?: (value: number) => void;
    /**
     * Maximum rating value
     */
    max?: number;
    /**
     * Enable half-star ratings
     */
    allowHalf?: boolean;
    /**
     * Read-only mode
     */
    readOnly?: boolean;
    /**
     * Size of the stars
     */
    size?: "sm" | "md" | "lg";
    /**
     * Disable the rating
     */
    disabled?: boolean;
    /**
     * Additional className
     */
    className?: string;
}

export function Rating({
    value = 0,
    onValueChange,
    max = 5,
    allowHalf = false,
    readOnly = false,
    size = "md",
    disabled = false,
    className,
}: RatingProps) {
    const [hoverValue, setHoverValue] = React.useState<number | null>(null);

    const sizeClasses = {
        sm: "h-4 w-4",
        md: "h-6 w-6",
        lg: "h-8 w-8",
    };

    const handleClick = (starValue: number) => {
        if (readOnly || disabled) return;
        onValueChange?.(starValue);
    };

    const handleMouseEnter = (starValue: number) => {
        if (readOnly || disabled) return;
        setHoverValue(starValue);
    };

    const handleMouseLeave = () => {
        setHoverValue(null);
    };

    const getStarValue = (index: number, half: boolean) => {
        return half ? index + 0.5 : index + 1;
    };

    const isStarFilled = (starValue: number) => {
        const displayValue = hoverValue !== null ? hoverValue : value;
        return displayValue >= starValue;
    };

    const isStarHalfFilled = (index: number) => {
        const displayValue = hoverValue !== null ? hoverValue : value;
        return displayValue > index && displayValue < index + 1;
    };

    return (
        <div
            className={cn(
                "inline-flex items-center gap-1",
                !readOnly && !disabled && "cursor-pointer",
                disabled && "opacity-50 cursor-not-allowed",
                className
            )}
            onMouseLeave={handleMouseLeave}
        >
            {Array.from({ length: max }, (_, index) => (
                <div key={index} className="relative">
                    {allowHalf ? (
                        <>
                            {/* Half star (left side) */}
                            <div
                                className="absolute inset-0 w-1/2 overflow-hidden"
                                onClick={() => handleClick(getStarValue(index, true))}
                                onMouseEnter={() => handleMouseEnter(getStarValue(index, true))}
                            >
                                <Star
                                    className={cn(
                                        sizeClasses[size],
                                        "transition-colors",
                                        isStarFilled(getStarValue(index, true))
                                            ? "fill-primary text-primary"
                                            : "fill-none text-muted-foreground"
                                    )}
                                />
                            </div>
                            {/* Full star (right side) */}
                            <div
                                onClick={() => handleClick(getStarValue(index, false))}
                                onMouseEnter={() => handleMouseEnter(getStarValue(index, false))}
                            >
                                <Star
                                    className={cn(
                                        sizeClasses[size],
                                        "transition-colors",
                                        isStarFilled(getStarValue(index, false))
                                            ? "fill-primary text-primary"
                                            : isStarHalfFilled(index)
                                                ? "fill-primary/50 text-primary"
                                                : "fill-none text-muted-foreground"
                                    )}
                                />
                            </div>
                        </>
                    ) : (
                        <Star
                            className={cn(
                                sizeClasses[size],
                                "transition-colors",
                                isStarFilled(getStarValue(index, false))
                                    ? "fill-primary text-primary"
                                    : "fill-none text-muted-foreground"
                            )}
                            onClick={() => handleClick(getStarValue(index, false))}
                            onMouseEnter={() => handleMouseEnter(getStarValue(index, false))}
                        />
                    )}
                </div>
            ))}
            {!readOnly && (
                <span className="ml-2 text-sm text-muted-foreground">
                    {value.toFixed(allowHalf ? 1 : 0)} / {max}
                </span>
            )}
        </div>
    );
}

Rating.displayName = "Rating";
