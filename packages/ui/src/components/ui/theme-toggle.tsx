import * as React from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { useTheme } from "@/contexts/ThemeContext";

export interface ThemeToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /**
   * Optional className for the button
   */
  className?: string;
  /**
   * Size of the button (only applies when mode="button")
   * @default "icon"
   */
  size?: "default" | "sm" | "lg" | "icon";
  /**
   * Display mode: button (default) or radio group
   * @default "button"
   */
  mode?: "button" | "radio";
  /**
   * Orientation for radio mode (only applies when mode="radio")
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
}

/**
 * ThemeToggle component that cycles through light, dark, and system themes.
 * Requires ThemeProvider from the library to be set up in your app.
 *
 * @example
 * ```tsx
 * import { ThemeToggle, ThemeProvider } from "@ctesibius/meccs-ui";
 *
 * function App() {
 *   return (
 *     <ThemeProvider defaultTheme="system" enableSystem>
 *       <ThemeToggle />
 *       <ThemeToggle mode="radio" orientation="horizontal" />
 *       <ThemeToggle mode="radio" orientation="vertical" />
 *     </ThemeProvider>
 *   );
 * }
 * ```
 */
export const ThemeToggle = React.forwardRef<HTMLButtonElement, ThemeToggleProps>(
  ({ className, size = "icon", mode = "button", orientation = "horizontal", onClick: propsOnClick, ...props }, ref) => {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    // Handle hydration
    React.useEffect(() => {
      setMounted(true);
    }, []);

    const toggleTheme = (e?: React.MouseEvent<HTMLButtonElement>) => {
      // #region agent log
      fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'theme-toggle.tsx:toggleTheme',message:'toggleTheme called',data:{currentTheme:theme,eventType:e?.type,isDefaultPrevented:e?.defaultPrevented,isPropagationStopped:e?.isPropagationStopped()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
      // #endregion

      if (theme === "light") {
        setTheme("dark");
      } else if (theme === "dark") {
        setTheme("system");
      } else {
        setTheme("light");
      }
    };

    const setThemeDirectly = (newTheme: "light" | "dark" | "system") => {
      setTheme(newTheme);
    };

    // Prevent hydration mismatch
    if (!mounted) {
      if (mode === "radio") {
        return (
          <div
            className={cn(
              "inline-flex gap-1 p-1 rounded-lg border border-border bg-background",
              orientation === "vertical" ? "flex-col" : "flex-row",
              className
            )}
          >
            <div className="h-8 w-8 flex items-center justify-center">
              <Sun className="h-4 w-4" />
            </div>
          </div>
        );
      }
      return (
        <Button
          ref={ref}
          variant="secondary"
          size={size}
          className={cn("h-9 w-9", className)}
          disabled
          {...props}
        >
          <Sun className="h-4 w-4" />
        </Button>
      );
    }

    // Radio mode
    if (mode === "radio") {
      const currentTheme = theme || "system";

      return (
        <RadioGroup
          value={currentTheme}
          onValueChange={(value) => setThemeDirectly(value as "light" | "dark" | "system")}
          variant="sliding"
          className={cn(
            "inline-flex gap-1 p-1 rounded-lg border border-border bg-background shadow-sm transition-all duration-200",
            orientation === "vertical" ? "flex-col" : "flex-row",
            className
          )}
        >
          <RadioGroupItem value="light">
            <Sun
              className={cn(
                "h-4 w-4 transition-all duration-200 ease-in-out",
                currentTheme === "light"
                  ? "rotate-0 scale-100 opacity-100"
                  : "rotate-90 scale-75 opacity-60"
              )}
            />
            <span className="sr-only">Light theme</span>
          </RadioGroupItem>
          <RadioGroupItem value="dark">
            <Moon
              className={cn(
                "h-4 w-4 transition-all duration-200 ease-in-out",
                currentTheme === "dark"
                  ? "rotate-0 scale-100 opacity-100"
                  : "rotate-90 scale-75 opacity-60"
              )}
            />
            <span className="sr-only">Dark theme</span>
          </RadioGroupItem>
          <RadioGroupItem value="system">
            <Monitor
              className={cn(
                "h-4 w-4 transition-all duration-200 ease-in-out",
                currentTheme === "system"
                  ? "rotate-0 scale-100 opacity-100"
                  : "rotate-90 scale-75 opacity-60"
              )}
            />
            <span className="sr-only">System theme</span>
          </RadioGroupItem>
        </RadioGroup>
      );
    }

    // Button mode (default) - always uses secondary variant
    // Merge onClick handlers: propsOnClick (from TooltipTrigger) and our toggleTheme
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      // #region agent log
      fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'theme-toggle.tsx:handleClick',message:'ThemeToggle handleClick called',data:{currentTheme:theme,hasPropsOnClick:!!propsOnClick,eventType:e?.type},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'G'})}).catch(()=>{});
      // #endregion
      // Call propsOnClick first (from TooltipTrigger), then our toggleTheme
      propsOnClick?.(e);
      toggleTheme(e);
    };

    return (
      <Button
        ref={ref}
        variant="secondary"
        size={size}
        className={cn("h-9 w-9 relative", className)}
        onClick={handleClick}
        onMouseDown={(e) => {
          // #region agent log
          fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'theme-toggle.tsx:Button onMouseDown',message:'Button onMouseDown handler called',data:{currentTheme:theme,eventType:e?.type},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
          // #endregion
        }}
        aria-label={`Current theme: ${theme || "system"}. Click to cycle theme.`}
        data-theme-toggle="true"
        {...props}
      >
        <Sun
          className={cn(
            "h-4 w-4 absolute transition-all duration-200",
            theme === "light"
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          )}
        />
        <Moon
          className={cn(
            "h-4 w-4 absolute transition-all duration-200",
            theme === "dark"
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          )}
        />
        <Monitor
          className={cn(
            "h-4 w-4 absolute transition-all duration-200",
            theme === "system" || !theme
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          )}
        />
        <span className="sr-only">Toggle theme</span>
      </Button>
    );
  }
);

ThemeToggle.displayName = "ThemeToggle";

