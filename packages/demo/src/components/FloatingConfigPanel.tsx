import { useState, useRef, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { useDemoDesignSystem } from '../contexts/DemoDesignSystemContext';
import { useDesignSystem } from '@ctesibius/meccs-ui';
import { Button } from '@ctesibius/meccs-ui';
import { Label } from '@ctesibius/meccs-ui';
import { Slider } from '@ctesibius/meccs-ui';
import { ColorPicker } from '@ctesibius/meccs-ui';
import { Popover, PopoverContent, PopoverTrigger } from '@ctesibius/meccs-ui';
import { Card } from '@ctesibius/meccs-ui';
import { Shuffle, RotateCcw, Palette, Ruler, Type, Box, Space, Grid3x3, Square, Settings, ChevronLeft, ChevronRight, GripVertical, Sun, Moon, Eye, EyeOff, Code, Download, Copy, Sparkles, Info } from 'lucide-react';
import { Separator } from '@ctesibius/meccs-ui';

const presetColors = [
  { name: 'Purple', hue: 262, lightness: 0.6, chroma: 0.15 },
  { name: 'Blue', hue: 217, lightness: 0.6, chroma: 0.15 },
  { name: 'Teal', hue: 180, lightness: 0.6, chroma: 0.15 },
  { name: 'Green', hue: 158, lightness: 0.94, chroma: 0.127 }, // OpenAI green
  { name: 'Orange', hue: 38, lightness: 0.6, chroma: 0.15 },
  { name: 'Red', hue: 0, lightness: 0.6, chroma: 0.15 },
  { name: 'Pink', hue: 330, lightness: 0.6, chroma: 0.15 },
  { name: 'Indigo', hue: 240, lightness: 0.6, chroma: 0.15 },
  { name: 'Cyan', hue: 195, lightness: 0.6, chroma: 0.15 },
  { name: 'Lime', hue: 120, lightness: 0.6, chroma: 0.15 },
  { name: 'Yellow', hue: 60, lightness: 0.6, chroma: 0.15 },
  { name: 'Rose', hue: 350, lightness: 0.6, chroma: 0.15 },
  { name: 'Violet', hue: 280, lightness: 0.6, chroma: 0.15 },
  { name: 'Emerald', hue: 160, lightness: 0.6, chroma: 0.15 },
  { name: 'Amber', hue: 45, lightness: 0.6, chroma: 0.15 },
  { name: 'Crimson', hue: 15, lightness: 0.6, chroma: 0.15 },
];

interface FloatingConfigPanelProps {
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
}

export function FloatingConfigPanel({ isOpen, onToggle }: FloatingConfigPanelProps) {
  const { tokens, updateToken, resetDefaults } = useDemoDesignSystem();
  const { tokens: brandTokens, updateToken: updateBrandToken, randomizeColors } = useDesignSystem(); // Get brand colors from library
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark' || (theme === 'system' && document.documentElement.classList.contains('dark'));

  // Get current theme colors for primary and accent
  const currentPrimaryH = isDark ? brandTokens.darkPrimaryH : brandTokens.primaryH;
  const currentPrimaryC = isDark ? brandTokens.darkPrimaryC : brandTokens.primaryC;
  const currentPrimaryL = isDark ? brandTokens.darkPrimaryL : brandTokens.primaryL;
  const currentAccentH = isDark ? brandTokens.darkAccentH : brandTokens.accentH;
  const currentAccentC = isDark ? brandTokens.darkAccentC : brandTokens.accentC;
  const currentAccentL = isDark ? brandTokens.darkAccentL : brandTokens.accentL;
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [panelWidth, setPanelWidth] = useState(400);
  const [showTones, setShowTones] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragType, setDragType] = useState<'hue' | 'sat' | 'light' | null>(null);
  const [showRgbPicker, setShowRgbPicker] = useState(false);
  const [rgbPickerType, setRgbPickerType] = useState<'light' | 'dark' | null>(null);
  const [showCssExport, setShowCssExport] = useState(false);
  const [primaryPickerOpen, setPrimaryPickerOpen] = useState(false);
  const [accentPickerOpen, setAccentPickerOpen] = useState(false);
  const [lightCardPickerOpen, setLightCardPickerOpen] = useState(false);
  const [darkCardPickerOpen, setDarkCardPickerOpen] = useState(false);
  const [lightBgPickerOpen, setLightBgPickerOpen] = useState(false);
  const [darkBgPickerOpen, setDarkBgPickerOpen] = useState(false);
  const [lightBorderPickerOpen, setLightBorderPickerOpen] = useState(false);
  const [darkBorderPickerOpen, setDarkBorderPickerOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const resizeRef = useRef<HTMLDivElement>(null);

  // Generate tone variations for a given hue
  const generateTones = (hue: number, saturation: number, lightness: number) => {
    const tones = [];
    const lightnessSteps = [95, 90, 80, 70, 60, 50, 40, 30, 20, 10, 5];
    const saturationSteps = [10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100];

    for (let i = 0; i < 11; i++) {
      const toneLightness = lightnessSteps[i];
      const toneSaturation = Math.min(saturationSteps[i], saturation);
      tones.push({
        name: `${i * 100}`,
        color: `hsl(${hue} ${toneSaturation}% ${toneLightness}%)`,
        lightness: toneLightness,
        saturation: toneSaturation
      });
    }
    return tones;
  };

  const primaryTones = generateTones(brandTokens.primaryH, brandTokens.primaryC * 100, brandTokens.primaryL * 100);
  const accentTones = generateTones(brandTokens.accentH, brandTokens.accentC * 100, brandTokens.accentL * 100);

  const handlePresetColor = (hue: number, lightness: number, chroma: number) => {
    updateToken('primaryH', hue);
    updateToken('primaryL', lightness);
    updateToken('primaryC', chroma);
    // Also update accent to match
    updateToken('accentH', hue);
    updateToken('accentL', lightness);
    updateToken('accentC', chroma);
    setShowSuggestions(true);
    setTimeout(() => setShowSuggestions(false), 2000);
  };


  // Helper functions for HSL to RGB conversion
  const hslToRgb = (h: number, s: number, l: number) => {
    h /= 360;
    s /= 100;
    l /= 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h * 6) % 2 - 1));
    const m = l - c / 2;

    let r, g, b;
    if (h < 1/6) {
      r = c; g = x; b = 0;
    } else if (h < 2/6) {
      r = x; g = c; b = 0;
    } else if (h < 3/6) {
      r = 0; g = c; b = x;
    } else if (h < 4/6) {
      r = 0; g = x; b = c;
    } else if (h < 5/6) {
      r = x; g = 0; b = c;
    } else {
      r = c; g = 0; b = x;
    }

    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255)
    };
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
        default: h = 0;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  const handleRgbColorClick = (r: number, g: number, b: number, type: 'light' | 'dark') => {
    const hsl = rgbToHsl(r, g, b);
    if (type === 'light') {
      updateToken('lightBgH', hsl.h);
      updateToken('lightBgC', hsl.s / 100);
      updateToken('lightBgL', hsl.l / 100);
    } else {
      updateToken('darkBgH', hsl.h);
      updateToken('darkBgC', hsl.s / 100);
      updateToken('darkBgL', hsl.l / 100);
    }
    // Don't close the picker - let user manually toggle
  };

  // Generate color shades based on current hue
  const generateColorShades = (hue: number, type: 'light' | 'dark') => {
    const shades = [];
    const lightnessSteps = type === 'light'
      ? [95, 90, 85, 80, 75, 70, 65, 60, 55, 50, 45, 40, 35, 30, 25, 20] // Light theme shades
      : [80, 70, 60, 50, 40, 30, 25, 20, 15, 12, 10, 8, 6, 4, 2, 0]; // Dark theme shades

    const saturationSteps = type === 'light'
      ? [5, 8, 12, 15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 42, 45] // Light theme saturation
      : [15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 42, 45, 48, 50, 55]; // Dark theme saturation

    for (let i = 0; i < 16; i++) {
      const rgb = hslToRgb(hue, saturationSteps[i], lightnessSteps[i]);
      shades.push({
        r: rgb.r,
        g: rgb.g,
        b: rgb.b,
        name: `${type === 'light' ? 'Light' : 'Dark'} ${i + 1}`,
        lightness: lightnessSteps[i],
        saturation: saturationSteps[i]
      });
    }
    return shades;
  };

  // Generate nearby hue suggestions
  const generateNearbyHues = (baseHue: number) => {
    const nearbyHues = [];
    const hueOffsets = [-30, -20, -10, 0, 10, 20, 30]; // Nearby hues

    for (const offset of hueOffsets) {
      const hue = (baseHue + offset + 360) % 360; // Ensure positive values
      nearbyHues.push({
        hue,
        name: `Hue ${hue}°`,
        offset: offset === 0 ? 'Current' : `${offset > 0 ? '+' : ''}${offset}°`
      });
    }
    return nearbyHues;
  };

  // Generate CSS variables for export
  const generateCssVariables = () => {
    const lightBgRgb = hslToRgb(tokens.lightBgH, tokens.lightBgC * 100, tokens.lightBgL * 100);
    const darkBgRgb = hslToRgb(tokens.darkBgH, tokens.darkBgC * 100, tokens.darkBgL * 100);

    return `/* MECCS UI Design System Variables - OKLCH */
:root {
  /* Primary Colors - OKLCH */
  --primary: oklch(${brandTokens.primaryL} ${brandTokens.primaryC} ${brandTokens.primaryH});
  --primary-foreground: oklch(0.98 0.0 0);

  /* Accent Colors - OKLCH */
  --accent: oklch(${brandTokens.accentL} ${brandTokens.accentC} ${brandTokens.accentH});
  --accent-foreground: oklch(0.98 0.0 0);

  /* Secondary Colors - OKLCH */
  --secondary: oklch(0.96 0.0 0);
  --secondary-foreground: oklch(0.09 0.0 0);

  /* Success Colors - OKLCH */
  --success: oklch(0.5 0.15 142);
  --success-foreground: oklch(0.98 0.0 0);

  /* Warning Colors - OKLCH */
  --warning: oklch(0.7 0.15 65);
  --warning-foreground: oklch(0.98 0.0 0);

  /* Destructive Colors - OKLCH */
  --destructive: oklch(0.6 0.15 25);
  --destructive-foreground: oklch(0.98 0.0 0);

  /* Background Colors - OKLCH */
  --background-light: oklch(${tokens.lightBgL} ${tokens.lightBgC} ${tokens.lightBgH});
  --background-dark: oklch(${tokens.darkBgL} ${tokens.darkBgC} ${tokens.darkBgH});
  --background: var(--background-light);

  /* Card Colors - OKLCH */
  --card-light: oklch(${tokens.lightCardL} ${tokens.lightCardC} ${tokens.lightCardH});
  --card-dark: oklch(${tokens.darkCardL} ${tokens.darkCardC} ${tokens.darkCardH});
  --card: var(--card-light);
  --card-foreground: oklch(0.09 0.0 0);

  /* Popover Colors - OKLCH */
  --popover: oklch(1.0 0.0 0);
  --popover-foreground: oklch(0.09 0.0 0);

  /* Muted Colors - OKLCH */
  --muted: oklch(0.96 0.0 0);
  --muted-foreground: oklch(0.45 0.0 0);

  /* Border Colors - OKLCH */
  --border-light: oklch(${tokens.lightBorderL} ${tokens.lightBorderC} ${tokens.lightBorderH});
  --border-dark: oklch(${tokens.darkBorderL} ${tokens.darkBorderC} ${tokens.darkBorderH});
  --border: var(--border-light);
  --border-width: ${tokens.borderThickness}px;

  /* Ring Colors - OKLCH */
  --ring: oklch(${brandTokens.primaryL} ${brandTokens.primaryC} ${brandTokens.primaryH});

  /* Radius - fixed value */
  --radius: 0.5rem;

  /* Shadows - OKLCH */
  --shadow-sm: 0 1px 2px 0 oklch(0.15 0.0 0 / 0.05);
  --shadow: 0 1px 3px 0 oklch(0.15 0.0 0 / 0.1), 0 1px 2px -1px oklch(0.15 0.0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px oklch(0.15 0.0 0 / 0.1), 0 2px 4px -2px oklch(0.15 0.0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px oklch(0.15 0.0 0 / 0.1), 0 4px 6px -4px oklch(0.15 0.0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px oklch(0.15 0.0 0 / 0.1), 0 8px 10px -6px oklch(0.15 0.0 0 / 0.1);
}

.dark {
  --background: var(--background-dark);
  --foreground: oklch(0.98 0.0 0);
  --card: var(--card-dark);
  --card-foreground: oklch(0.98 0.0 0);
  --popover: oklch(0.15 0.0 0);
  --popover-foreground: oklch(0.98 0.0 0);
  --primary-foreground: oklch(0.09 0.0 0);
  --secondary: oklch(0.15 0.0 0);
  --secondary-foreground: oklch(0.98 0.0 0);
  --muted: oklch(0.15 0.0 0);
  --muted-foreground: oklch(0.64 0.0 0);
  --accent: oklch(0.15 0.0 0);
  --accent-foreground: oklch(0.98 0.0 0);
  --destructive: oklch(0.6 0.15 25);
  --destructive-foreground: oklch(0.98 0.0 0);
  --border: var(--border-dark);
  --input: oklch(0.15 0.0 0);
  --ring: oklch(${brandTokens.primaryL} ${brandTokens.primaryC} ${brandTokens.primaryH});
}`;
  };

  const generateSampleIndexCss = () => {
    return `/* Sample index.css for SaaS Implementation */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }

  /* Import MECCS UI Variables */
  ${generateCssVariables()}
}

@layer components {
  /* Button Components */
  .btn-primary {
    @apply bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors;
  }

  .btn-secondary {
    @apply bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-md font-medium transition-colors;
  }

  .btn-outline {
    @apply border border-input bg-background hover:bg-accent hover:text-accent-foreground px-4 py-2 rounded-md font-medium transition-colors;
  }

  /* Card Components */
  .card {
    @apply rounded-lg border bg-card text-card-foreground shadow-sm;
  }

  .card-header {
    @apply flex flex-col space-y-1.5 p-6;
  }

  .card-content {
    @apply p-6 pt-0;
  }

  /* Input Components */
  .input {
    @apply flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50;
  }

  /* Glass Effect */
  .glass-effect {
    @apply bg-background/80 backdrop-blur-sm border border-border/50;
  }

  /* Utility Classes */
  .text-gradient {
    @apply bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent;
  }

  .shadow-glow {
    box-shadow: 0 0 20px color-mix(in oklch, var(--primary) 30%, transparent);
  }
}

@layer utilities {
  /* Custom Utilities */
  .animate-fade-in {
    animation: fadeIn 0.5s ease-in-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .animate-slide-up {
    animation: slideUp 0.3s ease-out;
  }

  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
}`;
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadCss = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Handle resizing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizing) {
        const newWidth = window.innerWidth - e.clientX;
        const minWidth = 300;
        const maxWidth = 600;

        if (newWidth >= minWidth && newWidth <= maxWidth) {
          setPanelWidth(newWidth);
          document.documentElement.style.setProperty('--config-panel-width', `${newWidth}px`);
        }
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  // Update CSS custom property when open state changes
  useEffect(() => {
    const marginRight = isOpen ? `${panelWidth}px` : '0px';
    document.documentElement.style.setProperty('--config-panel-width', marginRight);
  }, [isOpen, panelWidth]);

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  return (
    <>
      {/* Floating Panel - Only show when open */}
      {isOpen && (
        <div
          ref={panelRef}
          className="fixed top-0 right-0 h-screen bg-card/95 backdrop-blur-sm border-l border-border/50 shadow-2xl transition-all duration-300 z-50"
          style={{ width: `${panelWidth}px` }}
        >
          {/* Resize Handle */}
          <div
            ref={resizeRef}
            className="absolute left-0 top-0 w-1 h-full cursor-col-resize hover:bg-primary/20 transition-colors group"
            onMouseDown={handleResizeStart}
          >
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-16 bg-border group-hover:bg-primary/40 rounded-r-sm" />
          </div>

          {/* Header */}
          <div className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-border/50 z-10 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  <div>
                    <h2 className="font-semibold text-sm">Advanced Demo Config</h2>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      {isDark ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                      Active: {isDark ? 'Dark' : 'Light'} mode
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" onClick={resetDefaults} title="Reset to defaults">
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onToggle(false)}
                    title="Close panel"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                Extended customization capabilities (requires local context)
              </p>
              {/* Info Card */}
              <div className="p-2 bg-warning/10 border border-warning/30 rounded text-xs">
                <strong className="text-warning">Demo Mode:</strong> This configurator uses a local extended context to showcase how you can expand the library's capabilities. All design tokens are controllable here.
              </div>
          </div>

          {/* Content */}
          <div className="h-[calc(100vh-80px)] overflow-y-auto p-4 space-y-4">
            {/* Note: Branding controls (Primary/Accent) should use Branding Configurator */}
            <Card className="p-4 bg-muted/30 border-border/50">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Info className="w-4 h-4" />
                <p>
                  Primary and Accent colors are controlled by the <strong>Branding Configurator</strong>.
                  This panel manages UI colors (Background, Card, Border) and design properties.
                </p>
              </div>
            </Card>

            {/* Card Color Configuration */}
            <Card className="p-4 space-y-4">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Box className="w-4 h-4" />
                Card Colors
              </Label>

              {showSuggestions && (
                <div className="text-xs text-success bg-success/10 p-2 rounded">
                  ✓ Complementary colors generated with theme-appropriate backgrounds
                </div>
              )}


              {/* Live Theme Preview */}
              <div>
                <Label className="text-xs text-muted-foreground mb-3 block">Live Theme Preview</Label>
                <div className="grid grid-cols-2 gap-3">
                  {/* Light Theme Preview - Clickable */}
                  <button
                    onClick={() => setTheme('light')}
                    className={`relative overflow-hidden rounded-lg border border-border transition-all duration-300 hover:scale-105 ${
                      theme === 'light' ? 'ring-2 ring-primary/50 shadow-lg' : 'hover:shadow-md'
                    }`}
                  >
                    <div
                      className="h-24 w-full transition-all duration-500"
                      style={{ backgroundColor: `oklch(${tokens.lightBgL} ${tokens.lightBgC} ${tokens.lightBgH})` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5" />
                      <div className="absolute top-2 left-2 right-2">
                        <div className="flex items-center gap-2">
                          <Sun className="w-3 h-3 text-gray-700" />
                          <div className="text-xs font-medium text-gray-800">Light Theme</div>
                          {theme === 'light' && (
                            <div className="ml-auto w-2 h-2 rounded-full bg-primary" />
                          )}
                        </div>
                      </div>
                      <div className="absolute bottom-8 left-2 right-2">
                        <div className="flex gap-1">
                          <div
                            className="h-2 flex-1 rounded"
                            style={{ backgroundColor: `oklch(${brandTokens.primaryL} ${brandTokens.primaryC} ${brandTokens.primaryH})` }}
                          />
                          <div
                            className="h-2 flex-1 rounded"
                            style={{ backgroundColor: `oklch(${Math.min(brandTokens.primaryL + 0.05, 1)} ${Math.max(brandTokens.primaryC - 0.02, 0)} ${brandTokens.primaryH})` }}
                          />
                        </div>
                      </div>
                      {/* Color Codes */}
                      <div className="absolute bottom-1 left-2 right-2 space-y-0.5">
                        <div className="text-[9px] font-mono text-gray-600 bg-white/80 px-1 py-0.5 rounded text-center">
                          BG: OKLCH({tokens.lightBgL?.toFixed(2) || '0.00'}, {tokens.lightBgC?.toFixed(2) || '0.00'}, {Math.round(tokens.lightBgH || 0)}°)
                        </div>
                        <div className="text-[9px] font-mono text-gray-600 bg-white/80 px-1 py-0.5 rounded text-center">
                          Primary: OKLCH({brandTokens.primaryL?.toFixed(2) || '0.00'}, {brandTokens.primaryC?.toFixed(2) || '0.00'}, {Math.round(brandTokens.primaryH || 0)}°)
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Dark Theme Preview - Clickable */}
                  <button
                    onClick={() => setTheme('dark')}
                    className={`relative overflow-hidden rounded-lg border border-border transition-all duration-300 hover:scale-105 ${
                      theme === 'dark' ? 'ring-2 ring-primary/50 shadow-lg' : 'hover:shadow-md'
                    }`}
                  >
                    <div
                      className="h-24 w-full transition-all duration-500"
                      style={{ backgroundColor: `oklch(${tokens.darkBgL} ${tokens.darkBgC} ${tokens.darkBgH})` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5" />
                      <div className="absolute top-2 left-2 right-2">
                        <div className="flex items-center gap-2">
                          <Moon className="w-3 h-3 text-gray-300" />
                          <div className="text-xs font-medium text-gray-200">Dark Theme</div>
                          {theme === 'dark' && (
                            <div className="ml-auto w-2 h-2 rounded-full bg-primary" />
                          )}
                        </div>
                      </div>
                      <div className="absolute bottom-8 left-2 right-2">
                        <div className="flex gap-1">
                          <div
                            className="h-2 flex-1 rounded"
                            style={{ backgroundColor: `oklch(${brandTokens.primaryL} ${brandTokens.primaryC} ${brandTokens.primaryH})` }}
                          />
                          <div
                            className="h-2 flex-1 rounded"
                            style={{ backgroundColor: `oklch(${Math.min(brandTokens.primaryL + 0.05, 1)} ${Math.max(brandTokens.primaryC - 0.02, 0)} ${brandTokens.primaryH})` }}
                          />
                        </div>
                      </div>
                      {/* Color Codes */}
                      <div className="absolute bottom-1 left-2 right-2 space-y-0.5">
                        <div className="text-[9px] font-mono text-gray-300 bg-black/80 px-1 py-0.5 rounded text-center">
                          BG: OKLCH({tokens.darkBgL?.toFixed(2) || '0.00'}, {tokens.darkBgC?.toFixed(2) || '0.00'}, {Math.round(tokens.darkBgH || 0)}°)
                        </div>
                        <div className="text-[9px] font-mono text-gray-300 bg-black/80 px-1 py-0.5 rounded text-center">
                          Primary: OKLCH({brandTokens.primaryL?.toFixed(2) || '0.00'}, {brandTokens.primaryC?.toFixed(2) || '0.00'}, {Math.round(brandTokens.primaryH || 0)}°)
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Theme Switch Info */}
                <div className="mt-2 text-center">
                  <div className="text-xs text-muted-foreground">
                    Click on a theme preview to switch
                  </div>
                </div>
              </div>

              <Separator />

              {/* Design Rules Info */}
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Design Rules Applied</Label>
                <div className="text-xs text-muted-foreground space-y-1 p-2 bg-muted/30 rounded">
                  <div>• <strong>Warm colors</strong> (red, orange, yellow): Light backgrounds use very low saturation</div>
                  <div>• <strong>Cool colors</strong> (blue, purple, cyan): Light backgrounds use low saturation</div>
                  <div>• <strong>Green colors</strong>: Balanced saturation for both themes</div>
                  <div>• <strong>Dark theme</strong>: Always uses darker, more saturated backgrounds</div>
                </div>
              </div>

              <Separator />

              {/* CSS Export Section */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-xs text-muted-foreground">CSS Export & Implementation</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCssExport(!showCssExport)}
                    className="text-xs h-7 px-2"
                  >
                    {showCssExport ? <EyeOff className="w-3 h-3 mr-1" /> : <Code className="w-3 h-3 mr-1" />}
                    {showCssExport ? 'Hide CSS' : 'Show CSS'}
                  </Button>
                </div>

                {showCssExport && (
                  <div className="space-y-3">
                    {/* Installation Instructions */}
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <h4 className="text-sm font-semibold mb-2">📦 Installation</h4>
                      <div className="text-xs space-y-1 font-mono">
                        <div>npm install meccs-ui</div>
                        <div className="text-muted-foreground"># or</div>
                        <div>yarn add meccs-ui</div>
                      </div>
                    </div>

                    {/* Import Instructions */}
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <h4 className="text-sm font-semibold mb-2">🔧 Import in your app</h4>
                      <div className="text-xs space-y-1 font-mono">
                        <div>import 'meccs-ui/dist/index.css'</div>
                        <div className="text-muted-foreground">// Add to your main CSS file</div>
                      </div>
                    </div>

                    {/* CSS Variables Export */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label className="text-xs font-medium">CSS Variables</Label>
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(generateCssVariables())}
                            className="text-xs h-6 px-2"
                          >
                            <Copy className="w-3 h-3 mr-1" />
                            Copy
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => downloadCss(generateCssVariables(), 'meccs-ui-variables.css')}
                            className="text-xs h-6 px-2"
                          >
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                      <div className="bg-muted/20 rounded p-2 max-h-32 overflow-y-auto">
                        <pre className="text-[10px] font-mono text-muted-foreground whitespace-pre-wrap">
                          {generateCssVariables()}
                        </pre>
                      </div>
                    </div>

                    {/* Sample index.css Export */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label className="text-xs font-medium">Sample index.css</Label>
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(generateSampleIndexCss())}
                            className="text-xs h-6 px-2"
                          >
                            <Copy className="w-3 h-3 mr-1" />
                            Copy
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => downloadCss(generateSampleIndexCss(), 'index.css')}
                            className="text-xs h-6 px-2"
                          >
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                      <div className="bg-muted/20 rounded p-2 max-h-32 overflow-y-auto">
                        <pre className="text-[10px] font-mono text-muted-foreground whitespace-pre-wrap">
                          {generateSampleIndexCss()}
                        </pre>
                      </div>
                    </div>

                    {/* Usage Examples */}
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <h4 className="text-sm font-semibold mb-2">💡 Usage Examples</h4>
                      <div className="text-xs space-y-1 font-mono">
                        <div className="text-muted-foreground">// Use CSS variables</div>
                        <div>background-color: var(--primary);</div>
                        <div>border-radius: var(--radius);</div>
                        <div className="text-muted-foreground">// Use utility classes</div>
                        <div>&lt;button className="btn-primary"&gt;Click me&lt;/button&gt;</div>
                        <div>&lt;div className="card"&gt;Content&lt;/div&gt;</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              {/* Preset Colors */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <Label className="text-xs text-muted-foreground">Color Presets</Label>
                  <Button variant="outline" size="sm" onClick={randomizeColors} className="h-6 px-2 text-xs">
                    <Shuffle className="w-3 h-3 mr-1" />
                    Random
                  </Button>
                </div>
                <div className="grid grid-cols-6 gap-1">
                  {presetColors.map((color) => {
                    // Apply the same color harmony rule as randomizeColors
                    const triadic = (color.hue + 120) % 360;
                    const analogous = (color.hue + 30) % 360;
                    const accentHue = triadic > 150 && triadic < 210 ? triadic : analogous;

                    return (
                      <button
                        key={color.name}
                        onClick={() => {
                          updateBrandToken('primaryH', color.hue);
                          updateBrandToken('primaryC', color.chroma);
                          updateBrandToken('primaryL', color.lightness);
                          // Also set dark variants
                          updateBrandToken('darkPrimaryH', color.hue);
                          updateBrandToken('darkPrimaryC', color.chroma);
                          updateBrandToken('darkPrimaryL', Math.max(color.lightness - 0.2, 0.1));
                          // Set accent using color harmony rule (triadic or analogous)
                          updateBrandToken('accentH', accentHue);
                          updateBrandToken('accentC', color.chroma);
                          updateBrandToken('accentL', color.lightness);
                          updateBrandToken('darkAccentH', accentHue);
                          updateBrandToken('darkAccentC', color.chroma);
                          updateBrandToken('darkAccentL', Math.max(color.lightness - 0.2, 0.1));
                        }}
                        className="h-6 rounded border border-border transition-all hover:scale-110"
                        style={{ backgroundColor: `oklch(${color.lightness} ${color.chroma} ${color.hue})` }}
                        title={color.name}
                      />
                    );
                  })}
                </div>
              </div>

              <Separator />

              {/* Primary Color */}
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Primary Color</Label>

                {/* Theme Comparison */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded border border-border bg-card/50">
                    <div className="flex items-center gap-1 mb-1">
                      <Sun className="w-3 h-3 text-yellow-500" />
                      <span className="text-xs font-medium">Light Mode</span>
                    </div>
                    <div
                      className="h-8 w-full rounded border border-border mb-1"
                      style={{ backgroundColor: `oklch(${brandTokens.primaryL} ${brandTokens.primaryC} ${brandTokens.primaryH})` }}
                    />
                    <code className="text-[9px] font-mono text-muted-foreground">
                      L:{brandTokens.primaryL.toFixed(2)}
                    </code>
                  </div>
                  <div className="p-2 rounded border border-border bg-card/50">
                    <div className="flex items-center gap-1 mb-1">
                      <Moon className="w-3 h-3 text-blue-500" />
                      <span className="text-xs font-medium">Dark Mode</span>
                    </div>
                    <div
                      className="h-8 w-full rounded border border-border mb-1"
                      style={{ backgroundColor: `oklch(${brandTokens.darkPrimaryL} ${brandTokens.darkPrimaryC} ${brandTokens.darkPrimaryH})` }}
                    />
                    <code className="text-[9px] font-mono text-muted-foreground">
                      L:{brandTokens.darkPrimaryL.toFixed(2)}
                    </code>
                  </div>
                </div>

                {/* Clickable Color Bar with Picker */}
                <Popover open={primaryPickerOpen} onOpenChange={setPrimaryPickerOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="w-full h-16 rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: `oklch(${currentPrimaryL} ${currentPrimaryC} ${currentPrimaryH})` }}
                    >
                      <div className="text-xs font-mono text-white drop-shadow-md bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm font-medium">
                        OKLCH({currentPrimaryL.toFixed(2)}, {currentPrimaryC.toFixed(2)}, {Math.round(currentPrimaryH)}°)
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4 border border-border shadow-lg" align="center">
                    <ColorPicker
                      variant="inline"
                      value={`oklch(${currentPrimaryL} ${currentPrimaryC} ${currentPrimaryH})`}
                      onChange={(color) => {
                        const match = color.match(/oklch\(([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\)/);
                        if (match) {
                          // Update the current theme's tokens
                          if (isDark) {
                            updateBrandToken('darkPrimaryL', parseFloat(match[1]));
                            updateBrandToken('darkPrimaryC', parseFloat(match[2]));
                            updateBrandToken('darkPrimaryH', parseFloat(match[3]));
                            // Also update light mode with appropriate shade
                            updateBrandToken('primaryL', Math.min(parseFloat(match[1]) + 0.2, 1));
                            updateBrandToken('primaryC', parseFloat(match[2]));
                            updateBrandToken('primaryH', parseFloat(match[3]));
                          } else {
                            updateBrandToken('primaryL', parseFloat(match[1]));
                            updateBrandToken('primaryC', parseFloat(match[2]));
                            updateBrandToken('primaryH', parseFloat(match[3]));
                            // Also update dark mode with appropriate shade
                            updateBrandToken('darkPrimaryL', Math.max(parseFloat(match[1]) - 0.2, 0.1));
                            updateBrandToken('darkPrimaryC', parseFloat(match[2]));
                            updateBrandToken('darkPrimaryH', parseFloat(match[3]));
                          }
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <Separator />

              {/* Accent Color */}
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Accent Color</Label>

                {/* Theme Comparison */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded border border-border bg-card/50">
                    <div className="flex items-center gap-1 mb-1">
                      <Sun className="w-3 h-3 text-yellow-500" />
                      <span className="text-xs font-medium">Light Mode</span>
                    </div>
                    <div
                      className="h-8 w-full rounded border border-border mb-1"
                      style={{ backgroundColor: `oklch(${brandTokens.accentL} ${brandTokens.accentC} ${brandTokens.accentH})` }}
                    />
                    <code className="text-[9px] font-mono text-muted-foreground">
                      L:{brandTokens.accentL.toFixed(2)}
                    </code>
                  </div>
                  <div className="p-2 rounded border border-border bg-card/50">
                    <div className="flex items-center gap-1 mb-1">
                      <Moon className="w-3 h-3 text-blue-500" />
                      <span className="text-xs font-medium">Dark Mode</span>
                    </div>
                    <div
                      className="h-8 w-full rounded border border-border mb-1"
                      style={{ backgroundColor: `oklch(${brandTokens.darkAccentL} ${brandTokens.darkAccentC} ${brandTokens.darkAccentH})` }}
                    />
                    <code className="text-[9px] font-mono text-muted-foreground">
                      L:{brandTokens.darkAccentL.toFixed(2)}
                    </code>
                  </div>
                </div>

                {/* Clickable Color Bar with Picker */}
                <Popover open={accentPickerOpen} onOpenChange={setAccentPickerOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="w-full h-16 rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: `oklch(${currentAccentL} ${currentAccentC} ${currentAccentH})` }}
                    >
                      <div className="text-xs font-mono text-white drop-shadow-md bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm font-medium">
                        OKLCH({currentAccentL.toFixed(2)}, {currentAccentC.toFixed(2)}, {Math.round(currentAccentH)}°)
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4 border border-border shadow-lg" align="center">
                    <ColorPicker
                      variant="inline"
                      value={`oklch(${currentAccentL} ${currentAccentC} ${currentAccentH})`}
                      onChange={(color) => {
                        const match = color.match(/oklch\(([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\)/);
                        if (match) {
                          // Update the current theme's tokens
                          if (isDark) {
                            updateBrandToken('darkAccentL', parseFloat(match[1]));
                            updateBrandToken('darkAccentC', parseFloat(match[2]));
                            updateBrandToken('darkAccentH', parseFloat(match[3]));
                            // Also update light mode with appropriate shade
                            updateBrandToken('accentL', Math.min(parseFloat(match[1]) + 0.2, 1));
                            updateBrandToken('accentC', parseFloat(match[2]));
                            updateBrandToken('accentH', parseFloat(match[3]));
                          } else {
                            updateBrandToken('accentL', parseFloat(match[1]));
                            updateBrandToken('accentC', parseFloat(match[2]));
                            updateBrandToken('accentH', parseFloat(match[3]));
                            // Also update dark mode with appropriate shade
                            updateBrandToken('darkAccentL', Math.max(parseFloat(match[1]) - 0.2, 0.1));
                            updateBrandToken('darkAccentC', parseFloat(match[2]));
                            updateBrandToken('darkAccentH', parseFloat(match[3]));
                          }
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </Card>

            {/* Card Color Configuration */}
            <Card className="p-4 space-y-4">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Box className="w-4 h-4" />
                Card Colors
              </Label>

              {/* Light Theme Card */}
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Light Theme Card</Label>

                {/* Clickable Color Bar with Picker */}
                <Popover open={lightCardPickerOpen} onOpenChange={setLightCardPickerOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="w-full h-16 rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: `oklch(${tokens.lightCardL} ${tokens.lightCardC} ${tokens.lightCardH})` }}
                    >
                      <div className="text-xs font-mono text-white drop-shadow-md bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm font-medium">
                        OKLCH({tokens.lightCardL.toFixed(2)}, {tokens.lightCardC.toFixed(2)}, {Math.round(tokens.lightCardH)}°)
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4 border border-border shadow-lg" align="center">
                    <ColorPicker
                      variant="inline"
                      value={`oklch(${tokens.lightCardL} ${tokens.lightCardC} ${tokens.lightCardH})`}
                      onChange={(color) => {
                        const match = color.match(/oklch\(([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\)/);
                        if (match) {
                          updateToken('lightCardL', parseFloat(match[1]));
                          updateToken('lightCardC', parseFloat(match[2]));
                          updateToken('lightCardH', parseFloat(match[3]));
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <Separator />

              {/* Dark Theme Card */}
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Dark Theme Card</Label>

                {/* Clickable Color Bar with Picker */}
                <Popover open={darkCardPickerOpen} onOpenChange={setDarkCardPickerOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="w-full h-16 rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: `oklch(${tokens.darkCardL} ${tokens.darkCardC} ${tokens.darkCardH})` }}
                    >
                      <div className="text-xs font-mono text-white drop-shadow-md bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm font-medium">
                        OKLCH({tokens.darkCardL.toFixed(2)}, {tokens.darkCardC.toFixed(2)}, {Math.round(tokens.darkCardH)}°)
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4 border border-border shadow-lg" align="center">
                    <ColorPicker
                      variant="inline"
                      value={`oklch(${tokens.darkCardL} ${tokens.darkCardC} ${tokens.darkCardH})`}
                      onChange={(color) => {
                        const match = color.match(/oklch\(([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\)/);
                        if (match) {
                          updateToken('darkCardL', parseFloat(match[1]));
                          updateToken('darkCardC', parseFloat(match[2]));
                          updateToken('darkCardH', parseFloat(match[3]));
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </Card>

            {/* Background Color Configuration */}
            <Card className="p-4 space-y-4">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Box className="w-4 h-4" />
                Background Colors
              </Label>

              {/* RGB Color Picker Toggle */}
              <div className="flex items-center justify-between">
                <Label className="text-xs text-muted-foreground">Color Selection Method</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowRgbPicker(!showRgbPicker)}
                  className="text-xs h-7 px-2"
                >
                  {showRgbPicker ? <EyeOff className="w-3 h-3 mr-1" /> : <Eye className="w-3 h-3 mr-1" />}
                  {showRgbPicker ? 'Hide RGB Picker' : 'Show RGB Picker'}
                </Button>
              </div>

              {/* RGB Color Picker */}
              {showRgbPicker && (
                <div className="space-y-3">
                  {/* Dynamic Hue-Based Light Theme Colors */}
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1 block">
                      Light Theme Shades (Hue: {Math.round(tokens.lightBgH)}°)
                    </Label>
                    <div className="grid grid-cols-8 gap-0.5">
                      {generateColorShades(tokens.lightBgH, 'light').map((shade, index) => (
                        <button
                          key={index}
                          onClick={() => handleRgbColorClick(shade.r, shade.g, shade.b, 'light')}
                          className="w-4 h-6 rounded-sm border border-border hover:scale-110 transition-transform"
                          style={{ backgroundColor: `rgb(${shade.r}, ${shade.g}, ${shade.b})` }}
                          title={`${shade.name} - ${shade.saturation}% sat, ${shade.lightness}% light`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Hue-Based Dark Theme Colors */}
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1 block">
                      Dark Theme Shades (Hue: {Math.round(tokens.darkBgH)}°)
                    </Label>
                    <div className="grid grid-cols-8 gap-0.5">
                      {generateColorShades(tokens.darkBgH, 'dark').map((shade, index) => (
                        <button
                          key={index}
                          onClick={() => handleRgbColorClick(shade.r, shade.g, shade.b, 'dark')}
                          className="w-4 h-6 rounded-sm border border-border hover:scale-110 transition-transform"
                          style={{ backgroundColor: `rgb(${shade.r}, ${shade.g}, ${shade.b})` }}
                          title={`${shade.name} - ${shade.saturation}% sat, ${shade.lightness}% light`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Nearby Hue Suggestions */}
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1 block">
                      Nearby Hue Suggestions (Current: {Math.round(tokens.primaryH)}°)
                    </Label>
                    <div className="space-y-2">
                      {generateNearbyHues(tokens.primaryH).map((hueInfo, index) => (
                        <div key={index} className="space-y-1">
                          <div className="text-[10px] text-muted-foreground">
                            {hueInfo.name} {hueInfo.offset !== 'Current' && `(${hueInfo.offset})`}
                          </div>
                          <div className="grid grid-cols-8 gap-0.5">
                            {generateColorShades(hueInfo.hue, 'light').slice(0, 8).map((shade, shadeIndex) => (
                              <button
                                key={shadeIndex}
                                onClick={() => {
                                  updateToken('lightBgH', hueInfo.hue);
                                  updateToken('lightBgC', shade.saturation / 100);
                                  updateToken('lightBgL', shade.lightness / 100);
                                }}
                                className="w-4 h-4 rounded-sm border border-border hover:scale-110 transition-transform"
                                style={{ backgroundColor: `rgb(${shade.r}, ${shade.g}, ${shade.b})` }}
                                title={`Light: ${shade.saturation}% sat, ${shade.lightness}% light`}
                              />
                            ))}
                            {generateColorShades(hueInfo.hue, 'dark').slice(0, 8).map((shade, shadeIndex) => (
                              <button
                                key={shadeIndex + 8}
                                onClick={() => {
                                  updateToken('darkBgH', hueInfo.hue);
                                  updateToken('darkBgC', shade.saturation / 100);
                                  updateToken('darkBgL', shade.lightness / 100);
                                }}
                                className="w-4 h-4 rounded-sm border border-border hover:scale-110 transition-transform"
                                style={{ backgroundColor: `rgb(${shade.r}, ${shade.g}, ${shade.b})` }}
                                title={`Dark: ${shade.saturation}% sat, ${shade.lightness}% light`}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <Separator />

              {/* Light Theme Background */}
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Light Theme Background</Label>

                {/* Clickable Color Bar with Picker */}
                <Popover open={lightBgPickerOpen} onOpenChange={setLightBgPickerOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="w-full h-16 rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: `oklch(${tokens.lightBgL} ${tokens.lightBgC} ${tokens.lightBgH})` }}
                    >
                      <div className="text-xs font-mono text-white drop-shadow-md bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm font-medium">
                        OKLCH({tokens.lightBgL.toFixed(2)}, {tokens.lightBgC.toFixed(2)}, {Math.round(tokens.lightBgH)}°)
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4 border border-border shadow-lg" align="center">
                    <ColorPicker
                      variant="inline"
                      value={`oklch(${tokens.lightBgL} ${tokens.lightBgC} ${tokens.lightBgH})`}
                      onChange={(color) => {
                        const match = color.match(/oklch\(([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\)/);
                        if (match) {
                          updateToken('lightBgL', parseFloat(match[1]));
                          updateToken('lightBgC', parseFloat(match[2]));
                          updateToken('lightBgH', parseFloat(match[3]));
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <Separator />

              {/* Dark Theme Background */}
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Dark Theme Background</Label>

                {/* Clickable Color Bar with Picker */}
                <Popover open={darkBgPickerOpen} onOpenChange={setDarkBgPickerOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="w-full h-16 rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: `oklch(${tokens.darkBgL} ${tokens.darkBgC} ${tokens.darkBgH})` }}
                    >
                      <div className="text-xs font-mono text-white drop-shadow-md bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm font-medium">
                        OKLCH({tokens.darkBgL.toFixed(2)}, {tokens.darkBgC.toFixed(2)}, {Math.round(tokens.darkBgH)}°)
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4 border border-border shadow-lg" align="center">
                    <ColorPicker
                      variant="inline"
                      value={`oklch(${tokens.darkBgL} ${tokens.darkBgC} ${tokens.darkBgH})`}
                      onChange={(color) => {
                        const match = color.match(/oklch\(([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\)/);
                        if (match) {
                          updateToken('darkBgL', parseFloat(match[1]));
                          updateToken('darkBgC', parseFloat(match[2]));
                          updateToken('darkBgH', parseFloat(match[3]));
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </Card>

            {/* Border Color Configuration */}
            <Card className="p-4 space-y-4">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Square className="w-4 h-4" />
                Border
              </Label>

              {/* Border Radius */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold flex items-center gap-2">
                    <Ruler className="w-3 h-3" />
                    Border Radius
                  </Label>
                  <span className="text-xs text-muted-foreground">{tokens.radius}rem</span>
                </div>
                <Slider
                  value={[tokens.radius]}
                  onValueChange={([v]) => updateToken('radius', v)}
                  min={0}
                  max={2}
                  step={0.05}
                />
              </div>

              <Separator />

              {/* Light Theme Border */}
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Light Border</Label>

                {/* Clickable Color Bar with Picker */}
                <Popover open={lightBorderPickerOpen} onOpenChange={setLightBorderPickerOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="w-full h-16 rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: `oklch(${tokens.lightBorderL} ${tokens.lightBorderC} ${tokens.lightBorderH})` }}
                    >
                      <div className="text-xs font-mono text-white drop-shadow-md bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm font-medium">
                        OKLCH({tokens.lightBorderL.toFixed(2)}, {tokens.lightBorderC.toFixed(2)}, {Math.round(tokens.lightBorderH)}°)
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4 border border-border shadow-lg" align="center">
                    <ColorPicker
                      variant="inline"
                      value={`oklch(${tokens.lightBorderL} ${tokens.lightBorderC} ${tokens.lightBorderH})`}
                      onChange={(color) => {
                        const match = color.match(/oklch\(([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\)/);
                        if (match) {
                          updateToken('lightBorderL', parseFloat(match[1]));
                          updateToken('lightBorderC', parseFloat(match[2]));
                          updateToken('lightBorderH', parseFloat(match[3]));
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <Separator />

              {/* Dark Theme Border */}
              <div className="space-y-3">
                <Label className="text-xs font-semibold">Dark Border</Label>

                {/* Clickable Color Bar with Picker */}
                <Popover open={darkBorderPickerOpen} onOpenChange={setDarkBorderPickerOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="w-full h-16 rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer flex items-center justify-center"
                      style={{ backgroundColor: `oklch(${tokens.darkBorderL} ${tokens.darkBorderC} ${tokens.darkBorderH})` }}
                    >
                      <div className="text-xs font-mono text-white drop-shadow-md bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm font-medium">
                        OKLCH({tokens.darkBorderL.toFixed(2)}, {tokens.darkBorderC.toFixed(2)}, {Math.round(tokens.darkBorderH)}°)
                      </div>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-4 border border-border shadow-lg" align="center">
                    <ColorPicker
                      variant="inline"
                      value={`oklch(${tokens.darkBorderL} ${tokens.darkBorderC} ${tokens.darkBorderH})`}
                      onChange={(color) => {
                        const match = color.match(/oklch\(([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\)/);
                        if (match) {
                          updateToken('darkBorderL', parseFloat(match[1]));
                          updateToken('darkBorderC', parseFloat(match[2]));
                          updateToken('darkBorderH', parseFloat(match[3]));
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Smart Suggestions */}
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    // Make light border darker (keep hue and chroma, decrease lightness)
                    updateToken('lightBorderL', Math.max(tokens.lightBorderL - 0.15, 0));
                  }}
                  className="text-xs h-6 backdrop-blur-md bg-background/80 border-border/50 shadow-lg hover:shadow-xl transition-all relative overflow-hidden group"
                  style={{
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 -1px 0 0 rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <span className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none" />
                  <span className="relative z-10">Darker Light Border</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    // Make dark border lighter (keep hue and chroma, increase lightness)
                    updateToken('darkBorderL', Math.min(tokens.darkBorderL + 0.15, 1));
                  }}
                  className="text-xs h-6 backdrop-blur-md bg-background/80 border-border/50 shadow-lg hover:shadow-xl transition-all relative overflow-hidden group"
                  style={{
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 -1px 0 0 rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <span className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent pointer-events-none" />
                  <span className="relative z-10">Lighter Dark Border</span>
                </Button>
              </div>
            </Card>

            {/* Shadow Intensity Configuration */}
            <Card className="p-4 space-y-4">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Box className="w-4 h-4" />
                Shadow Intensity
              </Label>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Intensity</span>
                  <span className="text-xs text-muted-foreground">{tokens.shadowIntensity.toFixed(1)}x</span>
                </div>
                <Slider
                  value={[tokens.shadowIntensity]}
                  onValueChange={([v]) => updateToken('shadowIntensity', v)}
                  min={0}
                  max={2}
                  step={0.1}
                />
                <div className="h-16 bg-card rounded-lg border border-border" style={{
                  boxShadow: `0 10px 15px -3px oklch(0.15 0.0 0 / ${0.1 * tokens.shadowIntensity})`
                }} />
              </div>
            </Card>

            {/* Border Glow Configuration */}
            <Card className="p-4 space-y-4">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Border Glow
              </Label>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Glow Intensity</span>
                  <span className="text-xs text-muted-foreground">{(tokens.borderGlowIntensity * 100).toFixed(0)}%</span>
                </div>
                <Slider
                  value={[tokens.borderGlowIntensity]}
                  onValueChange={([v]) => updateToken('borderGlowIntensity', v)}
                  min={0}
                  max={1}
                  step={0.01}
                />
                <div className="h-16 bg-card rounded-lg border" style={{
                  borderColor: `oklch(${isDark ? tokens.darkPrimaryL : tokens.primaryL} ${isDark ? tokens.darkPrimaryC : tokens.primaryC} ${isDark ? tokens.darkPrimaryH : tokens.primaryH})`,
                  borderWidth: tokens.borderThickness,
                  boxShadow: `0 0 ${20 * tokens.borderGlowIntensity}px oklch(${isDark ? tokens.darkPrimaryL : tokens.primaryL} ${isDark ? tokens.darkPrimaryC : tokens.primaryC} ${isDark ? tokens.darkPrimaryH : tokens.primaryH} / ${tokens.borderGlowIntensity})`
                }} />
              </div>
            </Card>

            {/* Outdated controls section - removed as tokens only has primary/accent */}
            {/* These properties no longer exist in the minimal DesignSystemContext:
                - tokens.spacing
                - tokens.borderThickness
                - tokens.borderGlowIntensity
                - tokens.borderStyle
                - tokens.backgroundStyle
              */}

            {/* Export Config */}
            <Card className="p-4 space-y-2 bg-muted/50">
              <Label className="text-xs font-semibold">CSS Variables</Label>
              <pre className="text-[10px] bg-background p-2 rounded overflow-x-auto">
{`/* Primary & Accent Colors (Dynamically Configured) */
--primary: oklch(${tokens.primaryL} ${tokens.primaryC} ${tokens.primaryH});
--accent: oklch(${tokens.accentL} ${tokens.accentC} ${tokens.accentH});

/* Dark Mode Colors */
--primary (dark): oklch(${tokens.darkPrimaryL} ${tokens.darkPrimaryC} ${tokens.darkPrimaryH});
--accent (dark): oklch(${tokens.darkAccentL} ${tokens.darkAccentC} ${tokens.darkAccentH});

/* All other UI colors (background, card, border, etc.)
   are defined in the library's CSS for optimal color blending */`}
              </pre>
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
