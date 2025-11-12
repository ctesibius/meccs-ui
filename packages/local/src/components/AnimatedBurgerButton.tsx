import { Button } from "@ctesibius/meccs-ui";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@ctesibius/meccs-ui";

interface AnimatedBurgerButtonProps {
  isActive: boolean;
  onClick: () => void;
  className?: string;
}

export function AnimatedBurgerButton({ isActive, onClick, className }: AnimatedBurgerButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isActive !== undefined) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 1600);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  return (
    <>
      <style>{`
        @keyframes burger {
          15% {
            transform: translateY(8px);
          }
          30%,
          40% {
            transform: none;
          }
          60% {
            transform: translateY(12px);
          }
          75% {
            transform: translateY(-16px);
          }
          100% {
            transform: translateY(-10px);
          }
        }

        @keyframes move {
          15%,
          50% {
            transform: translateY(calc(10px * var(--m)));
          }
          30% {
            transform: translateY(calc(-6px * var(--m)));
          }
          35% {
            transform: translateY(calc(-8px * var(--m)));
          }
          65% {
            transform: translateY(calc(10px * var(--m))) rotate(calc(60deg * var(--r)));
          }
          90% {
            transform: translateY(calc(10px * var(--m))) rotate(calc(40deg * var(--r)));
          }
          80%,
          100% {
            transform: translateY(calc(10px * var(--m))) rotate(calc(45deg * var(--r)));
          }
        }

        .animated-burger {
          --duration: 1.6s;
          --color: var(--foreground);
          width: 36px;
          height: 36px;
          padding: 0;
          margin: 0;
          outline: none;
          position: relative;
          border: none;
          background: transparent;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          -webkit-appearance: none;
          -webkit-tap-highlight-color: transparent;
          border-radius: 0.375rem;
          transition: background-color 0.2s ease;
        }

        .animated-burger:hover {
          background-color: var(--accent);
        }

        .animated-burger::before,
        .animated-burger::after {
          content: '';
        }

        .animated-burger::before,
        .animated-burger::after,
        .animated-burger div {
          width: 18px;
          height: 2px;
          border-radius: 1px;
          background-color: var(--color);
          transition: transform 0.3s ease, opacity 0.3s ease;
          position: absolute;
        }

        .animated-burger div {
          margin: 0;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .animated-burger.animation {
          animation: burger var(--duration) linear forwards var(--direction, reverse);
        }

        .animated-burger.animation::before,
        .animated-burger.animation::after,
        .animated-burger.animation div {
          --m: 2;
          --r: -1;
          animation: move var(--duration) linear forwards var(--direction, reverse);
        }

        .animated-burger.animation div {
          --m: 1;
          --r: 1;
        }

        .animated-burger.animation::after {
          --m: 0;
          --r: 1;
        }

        .animated-burger.animation.active {
          --direction: normal;
        }

        /* Static states when not animating */
        .animated-burger:not(.animation)::before {
          top: calc(50% - 6px);
          left: 50%;
          transform: translate(-50%, 0);
        }

        .animated-burger:not(.animation)::after {
          top: calc(50% + 6px);
          left: 50%;
          transform: translate(-50%, 0);
        }

        .animated-burger:not(.animation) div {
          opacity: 1;
          transform: translate(-50%, -50%);
        }

        .animated-burger:not(.animation).static-active::before {
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(45deg);
        }

        .animated-burger:not(.animation).static-active::after {
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-45deg);
        }

        .animated-burger:not(.animation).static-active div {
          opacity: 0;
          transform: translate(-50%, -50%);
        }
      `}</style>
      <button
        className={cn(
          "animated-burger",
          isAnimating && "animation",
          isActive && isAnimating && "active",
          !isAnimating && isActive && "static-active",
          className
        )}
        onClick={onClick}
        aria-label={isActive ? "Close menu" : "Open menu"}
      >
        <div></div>
      </button>
    </>
  );
}

