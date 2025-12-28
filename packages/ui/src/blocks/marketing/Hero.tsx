/**
 * Hero Block
 *
 * A hero section component with multiple variants for landing pages.
 * Supports centered, split, and full-width layouts.
 */

"use client";

import * as React from "react";
import { cn } from "../../lib/utils";
import { Button } from "../../components/ui/button";

export interface HeroProps {
    /**
     * Hero title
     */
    title: string;
    /**
     * Hero description/subtitle
     */
    description?: string;
    /**
     * Primary CTA button text
     */
    primaryCta?: string;
    /**
     * Primary CTA button action
     */
    onPrimaryClick?: () => void;
    /**
     * Secondary CTA button text
     */
    secondaryCta?: string;
    /**
     * Secondary CTA button action
     */
    onSecondaryClick?: () => void;
    /**
     * Hero image/visual
     */
    image?: React.ReactNode;
    /**
     * Layout variant
     */
    variant?: "centered" | "split" | "minimal";
    /**
     * Additional className
     */
    className?: string;
}

export function Hero({
    title,
    description,
    primaryCta,
    onPrimaryClick,
    secondaryCta,
    onSecondaryClick,
    image,
    variant = "centered",
    className,
}: HeroProps) {
    if (variant === "split") {
        return (
            <section className={cn("py-20 lg:py-32", className)}>
                <div className="container">
                    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                        <div className="space-y-6">
                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                {title}
                            </h1>
                            {description && (
                                <p className="text-lg text-muted-foreground max-w-2xl">
                                    {description}
                                </p>
                            )}
                            <div className="flex flex-wrap gap-4">
                                {primaryCta && (
                                    <Button size="lg" onClick={onPrimaryClick}>
                                        {primaryCta}
                                    </Button>
                                )}
                                {secondaryCta && (
                                    <Button size="lg" variant="outline" onClick={onSecondaryClick}>
                                        {secondaryCta}
                                    </Button>
                                )}
                            </div>
                        </div>
                        {image && (
                            <div className="relative aspect-square lg:aspect-auto lg:h-[500px]">
                                {image}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        );
    }

    if (variant === "minimal") {
        return (
            <section className={cn("py-16 lg:py-24", className)}>
                <div className="container">
                    <div className="max-w-3xl space-y-6">
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                            {title}
                        </h1>
                        {description && (
                            <p className="text-lg text-muted-foreground">
                                {description}
                            </p>
                        )}
                        <div className="flex flex-wrap gap-4">
                            {primaryCta && (
                                <Button onClick={onPrimaryClick}>
                                    {primaryCta}
                                </Button>
                            )}
                            {secondaryCta && (
                                <Button variant="outline" onClick={onSecondaryClick}>
                                    {secondaryCta}
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // Centered variant (default)
    return (
        <section className={cn("py-20 lg:py-32", className)}>
            <div className="container">
                <div className="mx-auto max-w-4xl text-center space-y-8">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                    {description && (
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            {description}
                        </p>
                    )}
                    <div className="flex flex-wrap gap-4 justify-center">
                        {primaryCta && (
                            <Button size="lg" onClick={onPrimaryClick}>
                                {primaryCta}
                            </Button>
                        )}
                        {secondaryCta && (
                            <Button size="lg" variant="outline" onClick={onSecondaryClick}>
                                {secondaryCta}
                            </Button>
                        )}
                    </div>
                    {image && (
                        <div className="mt-12 relative aspect-video max-w-5xl mx-auto">
                            {image}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

Hero.displayName = "Hero";
