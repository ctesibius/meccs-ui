import * as React from "react";
import { SignupForm, SignupFormProps } from "../forms/SignupForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface SignupBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  logo?: React.ReactNode;
  formProps?: Omit<SignupFormProps, "className">;
  footer?: React.ReactNode;
  className?: string;
}

export const SignupBlock = React.forwardRef<HTMLDivElement, SignupBlockProps>(
  (
    {
      title = "Create an account",
      description = "Enter your information to get started",
      logo,
      formProps,
      footer,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "min-h-screen flex items-center justify-center bg-background p-4",
          className
        )}
        {...props}
      >
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1 text-center">
            {logo && <div className="flex justify-center mb-4">{logo}</div>}
            <CardTitle className="text-2xl font-bold">{title}</CardTitle>
            {description && (
              <CardDescription>{description}</CardDescription>
            )}
          </CardHeader>
          <CardContent>
            <SignupForm {...formProps} />
            {footer && <div className="mt-4 text-center text-sm">{footer}</div>}
          </CardContent>
        </Card>
      </div>
    );
  }
);

SignupBlock.displayName = "SignupBlock";

