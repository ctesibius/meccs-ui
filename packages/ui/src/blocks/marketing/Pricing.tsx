/**
 * Pricing Block
 *
 * A pricing table component with multiple tiers.
 * Supports monthly/yearly toggle and feature comparison.
 */

"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";

export interface PricingTier {
    /**
     * Tier name
     */
    name: string;
    /**
     * Tier description
     */
    description: string;
    /**
     * Monthly price
     */
    monthlyPrice: number;
    /**
     * Yearly price
     */
    yearlyPrice: number;
    /**
     * List of features
     */
    features: string[];
    /**
     * CTA button text
     */
    ctaText: string;
    /**
     * CTA button action
     */
    onCtaClick?: () => void;
    /**
     * Highlight this tier
     */
    highlighted?: boolean;
    /**
     * Badge text (e.g., "Popular")
     */
    badge?: string;
}

export interface PricingProps {
    /**
     * Section title
     */
    title?: string;
    /**
     * Section description
     */
    description?: string;
    /**
     * Array of pricing tiers
     */
    tiers: PricingTier[];
    /**
     * Show monthly/yearly toggle
     */
    showToggle?: boolean;
    /**
     * Additional className
     */
    className?: string;
}

export function Pricing({
    title,
    description,
    tiers,
    showToggle = true,
    className,
}: PricingProps) {
    const [isYearly, setIsYearly] = React.useState(false);

    return (
        <section className={cn("py-20 lg:py-32", className)}>
            <div className="container">
                {(title || description || showToggle) && (
                    <div className="mx-auto max-w-3xl text-center space-y-4 mb-16">
                        {title && (
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                {title}
                            </h2>
                        )}
                        {description && (
                            <p className="text-lg text-muted-foreground">
                                {description}
                            </p>
                        )}
                        {showToggle && (
                            <div className="flex items-center justify-center gap-4 mt-8">
                                <span className={cn(!isYearly && "font-semibold")}>Monthly</span>
                                <button
                                    onClick={() => setIsYearly(!isYearly)}
                                    className={cn(
                                        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                                        isYearly ? "bg-primary" : "bg-muted"
                                    )}
                                >
                                    <span
                                        className={cn(
                                            "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                                            isYearly ? "translate-x-6" : "translate-x-1"
                                        )}
                                    />
                                </button>
                                <span className={cn(isYearly && "font-semibold")}>
                                    Yearly
                                    <span className="ml-1 text-sm text-success">(Save 20%)</span>
                                </span>
                            </div>
                        )}
                    </div>
                )}

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {tiers.map((tier, index) => (
                        <Card
                            key={index}
                            className={cn(
                                "relative flex flex-col",
                                tier.highlighted && "border-primary shadow-lg"
                            )}
                        >
                            {tier.badge && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <Badge variant="default">{tier.badge}</Badge>
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle>{tier.name}</CardTitle>
                                <CardDescription>{tier.description}</CardDescription>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold">
                                        ${isYearly ? tier.yearlyPrice : tier.monthlyPrice}
                                    </span>
                                    <span className="text-muted-foreground">
                                        /{isYearly ? "year" : "month"}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <ul className="space-y-3">
                                    {tier.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-start gap-3">
                                            <Check className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                                            <span className="text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button
                                    className="w-full"
                                    variant={tier.highlighted ? "default" : "outline"}
                                    onClick={tier.onCtaClick}
                                >
                                    {tier.ctaText}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

Pricing.displayName = "Pricing";
