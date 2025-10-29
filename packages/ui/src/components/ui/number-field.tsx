import * as React from "react";
import { cn } from "@/lib/utils";
import { Input } from "./input";
import { Button } from "./button";

// NumberField Context
const NumberFieldContext = React.createContext<{
  fieldId: string
} | null>(null)

// NumberField Root Component
function NumberField({
  id,
  className,
  size = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  size?: "sm" | "default" | "lg"
}) {
  const generatedId = React.useId()
  const fieldId = id ?? generatedId

  return (
    <NumberFieldContext.Provider value={{ fieldId }}>
      <div
        id={fieldId}
        className={cn("flex w-full flex-col items-start gap-2", className)}
        data-slot="number-field"
        data-size={size}
        {...props}
      />
    </NumberFieldContext.Provider>
  )
}

// NumberField Group Component
function NumberFieldGroup({
  className,
  children,
  ...props
}: {
  className?: string
  children: React.ReactNode
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="number-field-group"
      className={cn("flex w-full items-center", className)}
      {...props}
    >
      {children}
    </div>
  )
}

// NumberField Input Component
function NumberFieldInput({
  className,
  size: _size, // Exclude HTML size attribute
  ...props
}: React.ComponentProps<"input">) {
  const context = React.useContext(NumberFieldContext)
  if (!context) {
    throw new Error("NumberFieldInput must be used within a NumberField")
  }

  return (
    <Input
      data-slot="number-field-input"
      className={cn("flex-1", className)}
      {...props}
    />
  )
}

// NumberField Increment Button
function NumberFieldIncrement({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="number-field-increment"
      variant="outline"
      size="icon"
      className={cn("rounded-l-none border-l-0", className)}
      {...props}
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
        />
      </svg>
    </Button>
  )
}

// NumberField Decrement Button
function NumberFieldDecrement({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="number-field-decrement"
      variant="outline"
      size="icon"
      className={cn("rounded-r-none border-r-0", className)}
      {...props}
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M18 12H6"
        />
      </svg>
    </Button>
  )
}

// NumberField Scrub Area Component
function NumberFieldScrubArea({
  className,
  children,
  ...props
}: {
  className?: string
  children: React.ReactNode
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="number-field-scrub-area"
      className={cn(
        "absolute inset-0 cursor-ew-resize",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
  NumberFieldScrubArea
};
