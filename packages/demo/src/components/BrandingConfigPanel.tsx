import { useState, useRef, useEffect } from 'react';
import { useDesignSystem } from '@ctesibius/meccs-ui';
import { useTheme } from 'next-themes';
import { Button } from '@ctesibius/meccs-ui';
import { Label } from '@ctesibius/meccs-ui';
import { ColorPicker } from '@ctesibius/meccs-ui';
import { Card } from '@ctesibius/meccs-ui';
import { Popover, PopoverContent, PopoverTrigger } from '@ctesibius/meccs-ui';
import { Shuffle, RotateCcw, Palette, Sparkles, Copy, Download, Eye, EyeOff, ChevronRight, Sun, Moon } from 'lucide-react';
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
];

interface BrandingConfigPanelProps {
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
}

export function BrandingConfigPanel({ isOpen, onToggle }: BrandingConfigPanelProps) {
  const { tokens, updateToken, randomizeColors, resetDefaults, getAccentRecommendations } = useDesignSystem();
  const { theme } = useTheme();
  const isDark = theme === 'dark' || (theme === 'system' && document.documentElement.classList.contains('dark'));
  const [showCssExport, setShowCssExport] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [panelWidth, setPanelWidth] = useState(400);
  const [primaryPickerOpen, setPrimaryPickerOpen] = useState(false);
  const [accentPickerOpen, setAccentPickerOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const resizeRef = useRef<HTMLDivElement>(null);

  // Get current theme colors
  const currentPrimaryH = isDark ? tokens.darkPrimaryH : tokens.primaryH;
  const currentPrimaryC = isDark ? tokens.darkPrimaryC : tokens.primaryC;
  const currentPrimaryL = isDark ? tokens.darkPrimaryL : tokens.primaryL;
  const currentAccentH = isDark ? tokens.darkAccentH : tokens.accentH;
  const currentAccentC = isDark ? tokens.darkAccentC : tokens.accentC;
  const currentAccentL = isDark ? tokens.darkAccentL : tokens.accentL;

  // Helper to update the correct theme's tokens
  const updateColor = (colorType: 'primary' | 'accent', property: 'H' | 'C' | 'L', value: number) => {
    if (isDark) {
      const key = `dark${colorType.charAt(0).toUpperCase() + colorType.slice(1)}${property}` as keyof typeof tokens;
      updateToken(key, value);
      // Also update light mode with appropriate shade for consistency
      const lightKey = `${colorType}${property}` as keyof typeof tokens;
      if (property === 'L') {
        // Adjust lightness for light mode (brighter)
        updateToken(lightKey, Math.min(value + 0.2, 1));
      } else {
        updateToken(lightKey, value);
      }
    } else {
      const key = `${colorType}${property}` as keyof typeof tokens;
      updateToken(key, value);
      // Also update dark mode with appropriate shade for consistency
      const darkKey = `dark${colorType.charAt(0).toUpperCase() + colorType.slice(1)}${property}` as keyof typeof tokens;
      if (property === 'L') {
        // Adjust lightness for dark mode (darker)
        updateToken(darkKey, Math.max(value - 0.2, 0));
      } else {
        updateToken(darkKey, value);
      }
    }
  };

  const generateCssVariables = () => {
    return `/* MECCS UI Branding Variables - What customers get */
/* Only primary and accent colors are configurable */

:root {
  /* Primary Colors - OKLCH */
  --primary: oklch(${tokens.primaryL} ${tokens.primaryC} ${tokens.primaryH});
  --primary-hover: oklch(${Math.max(tokens.primaryL - 0.1, 0)} ${tokens.primaryC} ${tokens.primaryH});

  /* Accent Colors - OKLCH */
  --accent: oklch(${tokens.accentL} ${tokens.accentC} ${tokens.accentH});
  --accent-hover: oklch(${Math.max(tokens.accentL - 0.1, 0)} ${tokens.accentC} ${tokens.accentH});
}

/* All other UI colors (background, card, border, etc.)
   are defined in the library's CSS for optimal color blending */`;
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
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

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      className="fixed top-0 right-0 h-screen bg-card/95 backdrop-blur-sm border-l border-border/50 shadow-2xl transition-all duration-300 z-50 flex flex-col"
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
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            <div>
              <h2 className="font-semibold text-sm">Branding Controls</h2>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                {isDark ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                Editing: {isDark ? 'Dark' : 'Light'} mode colors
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
        <p className="text-xs text-muted-foreground mt-1">
          Current theme colors with auto-adjustment for opposite mode
        </p>
        {/* Info Banner */}
        <div className="p-2 bg-primary/10 border border-primary/30 rounded text-xs mt-2">
          <strong className="text-primary">Smart Shades:</strong> Changes auto-adjust brightness for light/dark mode optimization.
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* CSS Export Section */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <Label className="text-xs text-muted-foreground">CSS Export</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCssExport(!showCssExport)}
              className="text-xs h-7 px-2"
            >
              {showCssExport ? <EyeOff className="w-3 h-3 mr-1" /> : <Eye className="w-3 h-3 mr-1" />}
              {showCssExport ? 'Hide' : 'Show'} CSS
            </Button>
          </div>

          {showCssExport && (
            <Card className="p-3 bg-muted/30">
              <div className="flex items-center justify-between mb-2">
                <Label className="text-xs font-medium">Branding Variables</Label>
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
                    onClick={() => downloadCss(generateCssVariables(), 'branding.css')}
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
            </Card>
          )}
        </div>

        <Separator />

        {/* Color Configuration */}
        <Card className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-semibold">Brand Colors</Label>
          </div>

          {/* Preset Colors */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <Label className="text-xs text-muted-foreground">Presets</Label>
              <Button variant="outline" size="sm" onClick={randomizeColors} className="h-6 px-2 text-xs">
                <Shuffle className="w-3 h-3 mr-1" />
                Random
              </Button>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {presetColors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => {
                    updateColor('primary', 'H', color.hue);
                    updateColor('primary', 'C', color.chroma);
                    updateColor('primary', 'L', color.lightness);
                    updateColor('accent', 'H', color.hue);
                    updateColor('accent', 'C', color.chroma);
                    updateColor('accent', 'L', color.lightness);
                  }}
                  className="h-6 rounded border border-border transition-all hover:scale-110"
                  style={{ backgroundColor: `oklch(${color.lightness} ${color.chroma} ${color.hue})` }}
                  title={color.name}
                />
              ))}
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
                  style={{ backgroundColor: `oklch(${tokens.primaryL} ${tokens.primaryC} ${tokens.primaryH})` }}
                />
                <code className="text-[9px] font-mono text-muted-foreground">
                  L:{tokens.primaryL.toFixed(2)}
                </code>
              </div>
              <div className="p-2 rounded border border-border bg-card/50">
                <div className="flex items-center gap-1 mb-1">
                  <Moon className="w-3 h-3 text-blue-500" />
                  <span className="text-xs font-medium">Dark Mode</span>
                </div>
                <div
                  className="h-8 w-full rounded border border-border mb-1"
                  style={{ backgroundColor: `oklch(${tokens.darkPrimaryL} ${tokens.darkPrimaryC} ${tokens.darkPrimaryH})` }}
                />
                <code className="text-[9px] font-mono text-muted-foreground">
                  L:{tokens.darkPrimaryL.toFixed(2)}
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
                      updateColor('primary', 'L', parseFloat(match[1]));
                      updateColor('primary', 'C', parseFloat(match[2]));
                      updateColor('primary', 'H', parseFloat(match[3]));
                    }
                  }}
                />
              </PopoverContent>
            </Popover>
          </div>

          <Separator />

          {/* Accent Color Recommendations */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <Label className="text-xs text-muted-foreground flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Recommended Accents
              </Label>
            </div>
            <div className="grid grid-cols-6 gap-0.5">
              {getAccentRecommendations().map((recommendation, index) => (
                <button
                  key={index}
                  onClick={() => {
                    updateColor('accent', 'H', recommendation.hue);
                    updateColor('accent', 'C', currentPrimaryC);
                    updateColor('accent', 'L', currentPrimaryL);
                  }}
                  className="relative overflow-hidden rounded border border-border transition-all duration-300 hover:scale-105 group"
                  title={`${recommendation.name}: ${recommendation.description}`}
                >
                  <div
                    className="h-6 w-full transition-all duration-500"
                    style={{ backgroundColor: recommendation.color }}
                  />
                </button>
              ))}
            </div>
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
                  style={{ backgroundColor: `oklch(${tokens.accentL} ${tokens.accentC} ${tokens.accentH})` }}
                />
                <code className="text-[9px] font-mono text-muted-foreground">
                  L:{tokens.accentL.toFixed(2)}
                </code>
              </div>
              <div className="p-2 rounded border border-border bg-card/50">
                <div className="flex items-center gap-1 mb-1">
                  <Moon className="w-3 h-3 text-blue-500" />
                  <span className="text-xs font-medium">Dark Mode</span>
                </div>
                <div
                  className="h-8 w-full rounded border border-border mb-1"
                  style={{ backgroundColor: `oklch(${tokens.darkAccentL} ${tokens.darkAccentC} ${tokens.darkAccentH})` }}
                />
                <code className="text-[9px] font-mono text-muted-foreground">
                  L:{tokens.darkAccentL.toFixed(2)}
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
                      updateColor('accent', 'L', parseFloat(match[1]));
                      updateColor('accent', 'C', parseFloat(match[2]));
                      updateColor('accent', 'H', parseFloat(match[3]));
                    }
                  }}
                />
              </PopoverContent>
            </Popover>
          </div>
        </Card>
      </div>
    </div>
  );
}
