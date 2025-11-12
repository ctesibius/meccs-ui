import { Search } from "lucide-react";
import { useState, useRef } from "react";

export function LiquidSearchInput() {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <style>{`
        .liquid-search {
          position: relative;
          width: 240px;
          height: 36px;
          box-sizing: border-box;
        }

        .liquid-search-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 99em;
          background-color: color-mix(in oklch, var(--background) 12%, transparent);
          backdrop-filter: blur(8px) saturate(150%);
          -webkit-backdrop-filter: blur(8px) saturate(150%);
          box-shadow:
            inset 0 0 0 1px color-mix(in oklch, var(--foreground) 10%, transparent),
            inset 0.9px 1.5px 0px -1px color-mix(in oklch, var(--foreground) 90%, transparent),
            inset -1px -1px 0px -1px color-mix(in oklch, var(--foreground) 80%, transparent),
            inset -1.5px -4px 0.5px -3px color-mix(in oklch, var(--foreground) 60%, transparent),
            inset -0.15px -0.5px 2px 0px color-mix(in oklch, var(--foreground) 12%, transparent),
            inset -0.75px 1.25px 0px -1px color-mix(in oklch, var(--foreground) 20%, transparent),
            inset 0px 1.5px 2px -1px color-mix(in oklch, var(--foreground) 20%, transparent),
            inset 1px -3.25px 0.5px -2px color-mix(in oklch, var(--foreground) 10%, transparent),
            0px 0.5px 2.5px 0px color-mix(in oklch, var(--foreground) 10%, transparent),
            0px 3px 8px 0px color-mix(in oklch, var(--foreground) 8%, transparent);
          transition:
            background-color 400ms cubic-bezier(1, 0.0, 0.4, 1),
            box-shadow 400ms cubic-bezier(1, 0.0, 0.4, 1);
        }

        .liquid-search-wrapper:focus-within {
          background-color: color-mix(in oklch, var(--background) 20%, transparent);
          box-shadow:
            inset 0 0 0 1px color-mix(in oklch, var(--primary) 30%, transparent),
            inset 0.9px 1.5px 0px -1px color-mix(in oklch, var(--foreground) 90%, transparent),
            inset -1px -1px 0px -1px color-mix(in oklch, var(--foreground) 80%, transparent),
            inset -1.5px -4px 0.5px -3px color-mix(in oklch, var(--foreground) 60%, transparent),
            inset -0.15px -0.5px 2px 0px color-mix(in oklch, var(--primary) 20%, transparent),
            inset -0.75px 1.25px 0px -1px color-mix(in oklch, var(--primary) 30%, transparent),
            inset 0px 1.5px 2px -1px color-mix(in oklch, var(--primary) 20%, transparent),
            inset 1px -3.25px 0.5px -2px color-mix(in oklch, var(--primary) 15%, transparent),
            0px 0.5px 2.5px 0px color-mix(in oklch, var(--primary) 20%, transparent),
            0px 3px 8px 0px color-mix(in oklch, var(--primary) 15%, transparent),
            0px 0px 0px 3px color-mix(in oklch, var(--primary) 20%, transparent);
        }

        .liquid-search-input {
          position: absolute;
          inset: 2px;
          width: calc(100% - 4px);
          height: calc(100% - 5px);
          border: none;
          outline: none;
          background: transparent;
          padding: 0 40px 0 36px;
          border-radius: 99em;
          font-size: 14px;
          color: var(--foreground);
          z-index: 1;
        }

        .liquid-search-input::placeholder {
          color: color-mix(in oklch, var(--foreground) 50%, transparent);
        }

        .liquid-search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          color: color-mix(in oklch, var(--foreground) 60%, transparent);
          z-index: 2;
          pointer-events: none;
          transition: color 200ms ease;
        }

        .liquid-search-wrapper:focus-within .liquid-search-icon {
          color: var(--primary);
        }

        .liquid-search-glow {
          position: absolute;
          inset: 0;
          border-radius: 99em;
          background: radial-gradient(
            circle at center,
            color-mix(in oklch, var(--primary) 15%, transparent) 0%,
            transparent 70%
          );
          opacity: 0;
          pointer-events: none;
          transition: opacity 400ms cubic-bezier(1, 0.0, 0.4, 1);
          z-index: 0;
        }

        .liquid-search-wrapper:focus-within .liquid-search-glow {
          opacity: 1;
          animation: liquid-pulse 2s ease-in-out infinite;
        }

        @keyframes liquid-pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.02);
          }
        }
      `}</style>
      <div className="liquid-search">
        <div className="liquid-search-wrapper">
          <div className="liquid-search-glow" />
          <Search className="liquid-search-icon" />
          <input
            ref={inputRef}
            type="search"
            className="liquid-search-input"
            placeholder="Search..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
      </div>
    </>
  );
}

