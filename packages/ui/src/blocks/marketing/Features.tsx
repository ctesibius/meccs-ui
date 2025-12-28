/**
 * Features Block
 *
 * A features showcase component with grid layout.
 * Displays features with icons, titles, and descriptions.
 */

"use client";

import * as React from "react";
import { cn } from "../../lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";

export interface Feature {
    /**
     * Feature icon
     */
    icon?: React.ReactNode;
    /**
     * Feature title
     */
    title: string;
    /**
     * Feature description
     */
    description: string;
}

export interface FeaturesProps {
    /**
     * Section title
     */
    title?: string;
    /**
     * Section description
     */
    description?: string;
    /**
     * Array of features
     */
    features: Feature[];
    /**
     * Number of columns
     */
    columns?: 2 | 3 | 4;
    /**
     * Additional className
     */
    className?: string;
}

export function Features({
    title,
    description,
    features,
    columns = 3,
    className,
}: FeaturesProps) {
    const gridClasses = {
        2: "md:grid-cols-2",
        3: "md:grid-cols-2 lg:grid-cols-3",
        4: "md:grid-cols-2 lg:grid-cols-4",
    };

    return (
        <section className={cn("py-20 lg:py-32", className)}>
            <div className="container">
                {(title || description) && (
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
                    </div>
                )}

                <div className={cn("grid gap-8", gridClasses[columns])}>
                    {features.map((feature, index) => (
                        <Card key={index} className="border-border">
                            <CardHeader>
                                {feature.icon && (
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        {feature.icon}
                                    </div>
                                )}
                                <CardTitle>{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base">
                                    {feature.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

Features.displayName = "Features";
