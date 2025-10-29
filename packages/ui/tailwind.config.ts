import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const withOpacity = (variable: string) => {
  return ({ opacityValue }: { opacityValue?: string }) => {
    if (opacityValue === undefined) {
      return `var(${variable})`;
    }

    const opacity = Number(opacityValue);
    if (Number.isNaN(opacity)) {
      return `var(${variable})`;
    }

    return `color-mix(in oklch, var(${variable}) ${opacity * 100}%, transparent)`;
  };
};

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: withOpacity("--border"),
        input: withOpacity("--input"),
        ring: withOpacity("--ring"),
        background: withOpacity("--background"),
        foreground: withOpacity("--foreground"),
        primary: {
          DEFAULT: withOpacity("--primary"),
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: withOpacity("--secondary"),
          foreground: "var(--secondary-foreground)",
        },
        accent: {
          DEFAULT: withOpacity("--accent"),
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: withOpacity("--destructive"),
          foreground: "var(--destructive-foreground)",
        },
        success: {
          DEFAULT: withOpacity("--success"),
          foreground: "var(--success-foreground)",
        },
        warning: {
          DEFAULT: withOpacity("--warning"),
          foreground: "var(--warning-foreground)",
        },
        info: {
          DEFAULT: withOpacity("--info"),
          foreground: "var(--info-foreground)",
        },
        muted: {
          DEFAULT: withOpacity("--muted"),
          foreground: "var(--muted-foreground)",
        },
        popover: {
          DEFAULT: withOpacity("--popover"),
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: withOpacity("--card"),
          foreground: "var(--card-foreground)",
        },
        sidebar: {
          DEFAULT: withOpacity("--sidebar-background"),
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: withOpacity("--sidebar-border"),
          ring: withOpacity("--sidebar-ring"),
        },
        glass: "var(--glass)",
        "glass-border": "var(--glass-border)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;

