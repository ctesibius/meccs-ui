import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";

export function ThemeToggle() {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [previousOption, setPreviousOption] = useState<string>("1");
  const switcherRef = useRef<HTMLFieldSetElement>(null);

  // Handle hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Determine active theme
  const getActiveTheme = () => {
    if (!mounted) return "light";
    if (theme === "system") return "system";
    return theme || resolvedTheme || "light";
  };

  const activeTheme = getActiveTheme();
  const currentOption = activeTheme === "light" ? "1" : activeTheme === "dark" ? "2" : "3";

  useEffect(() => {
    if (switcherRef.current) {
      switcherRef.current.setAttribute("c-previous", previousOption);
      setPreviousOption(currentOption);
    }
  }, [currentOption, previousOption]);

  const themes = [
    { value: "light" as const, option: "1", icon: Sun, label: "Light" },
    { value: "dark" as const, option: "2", icon: Moon, label: "Dark" },
    { value: "system" as const, option: "3", icon: Monitor, label: "System" },
  ];

  return (
    <>
      <style>{`
        .theme-switcher {
          position: relative;
          display: flex;
          align-items: center;
          gap: 3px;
          width: 107px;
          max-width: 107px;
          height: 32px;
          max-height: 32px;
          box-sizing: border-box;
          padding: 3px 5px 4px;
          margin: 0;
          border: none;
          border-radius: 99em;
          background-color: color-mix(in oklch, var(--background) 12%, transparent);
          backdrop-filter: blur(8px) saturate(150%);
          -webkit-backdrop-filter: blur(8px) saturate(150%);
          box-shadow:
            inset 0 0 0 1px color-mix(in oklch, var(--foreground) 4%, transparent),
            inset 0.9px 1.5px 0px -1px color-mix(in oklch, var(--foreground) 15%, transparent),
            inset -1px -1px 0px -1px color-mix(in oklch, var(--foreground) 12%, transparent),
            inset -1.5px -4px 0.5px -3px color-mix(in oklch, var(--foreground) 8%, transparent),
            inset -0.15px -0.5px 2px 0px color-mix(in oklch, var(--foreground) 5%, transparent),
            inset -0.75px 1.25px 0px -1px color-mix(in oklch, var(--foreground) 6%, transparent),
            inset 0px 1.5px 2px -1px color-mix(in oklch, var(--foreground) 6%, transparent),
            inset 1px -3.25px 0.5px -2px color-mix(in oklch, var(--foreground) 4%, transparent),
            0px 0.5px 2.5px 0px color-mix(in oklch, var(--foreground) 6%, transparent),
            0px 3px 8px 0px color-mix(in oklch, var(--foreground) 5%, transparent);
          transition:
            background-color 400ms cubic-bezier(1, 0.0, 0.4, 1),
            box-shadow 400ms cubic-bezier(1, 0.0, 0.4, 1);
        }

        .theme-switcher::after {
          content: '';
          position: absolute;
          left: 3px;
          top: 2px;
          display: block;
          width: 32px;
          height: calc(100% - 4px);
          border-radius: 99em;
          background-color: color-mix(in oklch, var(--background) 36%, transparent);
          z-index: 0;
          box-shadow:
            inset 0 0 0 1px color-mix(in oklch, var(--foreground) 10%, transparent),
            inset 1px 0.5px 0px -0.5px color-mix(in oklch, var(--foreground) 90%, transparent),
            inset -0.75px -0.5px 0px -0.5px color-mix(in oklch, var(--foreground) 80%, transparent),
            inset -1px -3px 0.5px -2.5px color-mix(in oklch, var(--foreground) 60%, transparent),
            inset -0.5px 1px 1.5px -0.5px color-mix(in oklch, var(--foreground) 20%, transparent),
            inset 0px -2px 0.5px -1px color-mix(in oklch, var(--foreground) 10%, transparent),
            0px 1.5px 3px 0px color-mix(in oklch, var(--foreground) 8%, transparent);
        }

        .theme-switcher[data-option="1"]::after {
          translate: 0 0;
          transform-origin: right;
          transition:
            background-color 400ms cubic-bezier(1, 0.0, 0.4, 1),
            box-shadow 400ms cubic-bezier(1, 0.0, 0.4, 1),
            translate 400ms cubic-bezier(1, 0.0, 0.4, 1);
          animation: scaleToggle1 440ms ease;
        }

        .theme-switcher[data-option="2"]::after {
          translate: 35.5px 0;
          transition:
            background-color 400ms cubic-bezier(1, 0.0, 0.4, 1),
            box-shadow 400ms cubic-bezier(1, 0.0, 0.4, 1),
            translate 400ms cubic-bezier(1, 0.0, 0.4, 1);
          animation: scaleToggle2 440ms ease;
        }

        .theme-switcher[data-option="3"]::after {
          translate: 71px 0;
          transform-origin: left;
          transition:
            background-color 400ms cubic-bezier(1, 0.0, 0.4, 1),
            box-shadow 400ms cubic-bezier(1, 0.0, 0.4, 1),
            translate 400ms cubic-bezier(1, 0.0, 0.4, 1);
          animation: scaleToggle3 440ms ease;
        }

        .theme-switcher[data-previous="1"][data-option="2"]::after {
          transform-origin: left;
        }

        .theme-switcher[data-previous="3"][data-option="2"]::after {
          transform-origin: right;
        }

        @keyframes scaleToggle1 {
          0% { scale: 1 1; }
          50% { scale: 1.1 1; }
          100% { scale: 1 1; }
        }

        @keyframes scaleToggle2 {
          0% { scale: 1 1; }
          50% { scale: 1.2 1; }
          100% { scale: 1 1; }
        }

        @keyframes scaleToggle3 {
          0% { scale: 1 1; }
          50% { scale: 1.1 1; }
          100% { scale: 1 1; }
        }

        .theme-option {
          --c: var(--foreground);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0;
          width: 32px;
          height: 100%;
          box-sizing: border-box;
          border-radius: 99em;
          opacity: 1;
          transition: all 160ms;
          cursor: pointer;
          position: relative;
          z-index: 1;
          flex-shrink: 0;
        }

        .theme-option:hover {
          --c: var(--primary);
        }

        .theme-option:hover .theme-icon {
          scale: 1.2;
        }

        .theme-option:has(input:checked) {
          --c: var(--foreground);
          cursor: auto;
        }

        .theme-option:has(input:checked) .theme-icon {
          scale: 1;
        }

        .theme-input {
          clip: rect(0 0 0 0);
          clip-path: inset(100%);
          height: 1px;
          width: 1px;
          overflow: hidden;
          position: absolute;
          white-space: nowrap;
        }

        .theme-icon {
          display: block;
          width: 100%;
          height: 100%;
          transition: scale 200ms cubic-bezier(0.5, 0, 0, 1);
          color: var(--c);
        }
      `}</style>
      <fieldset
        ref={switcherRef}
        className="theme-switcher"
        data-option={currentOption}
        data-previous={previousOption}
      >
        <legend className="sr-only">Choose theme</legend>
        {themes.map(({ value, option, icon: Icon, label }) => {
          const isChecked = activeTheme === value;
          return (
            <label key={value} className="theme-option">
              <input
                type="radio"
                name="theme"
                value={value}
                className="theme-input"
                checked={isChecked}
                onChange={() => setTheme(value)}
                disabled={!mounted}
              />
              <Icon className="theme-icon h-3.5 w-3.5" />
              <span className="sr-only">{label}</span>
            </label>
          );
        })}
      </fieldset>
    </>
  );
}

