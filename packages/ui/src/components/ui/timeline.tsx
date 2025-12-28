/**
 * Timeline Component
 *
 * A vertical timeline component for displaying events and activities.
 * Supports icons, timestamps, and descriptions.
 *
 * @example
 * ```tsx
 * <Timeline>
 *   <TimelineItem
 *     title="Event 1"
 *     description="Description"
 *     timestamp="2 hours ago"
 *     icon={<CheckIcon />}
 *   />
 * </Timeline>
 * ```
 */

"use client";

import * as React from "react";
import { Circle } from "lucide-react";
import { cn } from "../../lib/utils";

export interface TimelineItemProps {
    /**
     * Title of the timeline item
     */
    title: string;
    /**
     * Description or content
     */
    description?: React.ReactNode;
    /**
     * Timestamp text
     */
    timestamp?: string;
    /**
     * Icon to display
     */
    icon?: React.ReactNode;
    /**
     * Variant color
     */
    variant?: "default" | "primary" | "success" | "warning" | "destructive";
    /**
     * Is this the last item?
     */
    isLast?: boolean;
    /**
     * Additional className
     */
    className?: string;
}

export function TimelineItem({
    title,
    description,
    timestamp,
    icon,
    variant = "default",
    isLast = false,
    className,
}: TimelineItemProps) {
    const variantClasses = {
        default: "bg-muted text-muted-foreground",
        primary: "bg-primary text-primary-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        destructive: "bg-destructive text-destructive-foreground",
    };

    return (
        <div className={cn("relative flex gap-4 pb-8", isLast && "pb-0", className)}>
            {/* Timeline line */}
            {!isLast && (
                <div className="absolute left-4 top-8 h-full w-px bg-border" />
            )}

            {/* Icon */}
            <div
                className={cn(
                    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    variantClasses[variant]
                )}
            >
                {icon || <Circle className="h-4 w-4" />}
            </div>

            {/* Content */}
            <div className="flex-1 space-y-1 pt-0.5">
                <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold leading-none">{title}</h4>
                    {timestamp && (
                        <time className="text-xs text-muted-foreground">{timestamp}</time>
                    )}
                </div>
                {description && (
                    <div className="text-sm text-muted-foreground">{description}</div>
                )}
            </div>
        </div>
    );
}

TimelineItem.displayName = "TimelineItem";

export interface TimelineProps {
    /**
     * Timeline items
     */
    children: React.ReactNode;
    /**
     * Additional className
     */
    className?: string;
}

export function Timeline({ children, className }: TimelineProps) {
    const childrenArray = React.Children.toArray(children);

    return (
        <div className={cn("space-y-0", className)}>
            {React.Children.map(childrenArray, (child, index) => {
                if (React.isValidElement(child)) {
                    return React.cloneElement(child, {
                        ...child.props,
                        isLast: index === childrenArray.length - 1,
                    } as any);
                }
                return child;
            })}
        </div>
    );
}

Timeline.displayName = "Timeline";
