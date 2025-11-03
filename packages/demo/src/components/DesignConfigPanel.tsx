import { useState } from 'react';
import { useDesignSystem } from '@ctesibius/meccs-ui';
import { Button } from '@ctesibius/meccs-ui';
import { Label } from '@ctesibius/meccs-ui';
import { Slider } from '@ctesibius/meccs-ui';
import { ColorSlider } from '@ctesibius/meccs-ui';
import { Card } from '@ctesibius/meccs-ui';
import { Shuffle, RotateCcw, Palette, Ruler, Type, Box, Space, Grid3x3, Square, Sparkles } from 'lucide-react';
import { Separator } from '@ctesibius/meccs-ui';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@ctesibius/meccs-ui";
import { Settings } from 'lucide-react';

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

export function DesignConfigPanel() {
  const { tokens, updateToken, generateColorScheme, randomizeColors, resetDefaults, getAccentRecommendations } = useDesignSystem();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [open, setOpen] = useState(false);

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

  return (
    <Drawer open={open} onOpenChange={setOpen} direction="right">
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="fixed top-4 right-4 z-50 h-10 w-10 rounded-full shadow-lg bg-card/90 backdrop-blur-sm border-border/50"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </DrawerTrigger>
      <DrawerContent className="h-screen w-[400px] fixed right-0 top-0 mt-0 rounded-none">
        <div className="h-full overflow-y-auto">
          <DrawerHeader className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-border z-10">
            <div className="flex items-center justify-between">
              <DrawerTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Design Configuration
              </DrawerTitle>
              <Button variant="ghost" size="icon" onClick={resetDefaults} title="Reset to defaults">
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
            <DrawerDescription>
              Customize your design system tokens and see changes in real-time
            </DrawerDescription>
          </DrawerHeader>

          <div className="p-6 space-y-6">

      {/* Color Configuration */}
      <Card className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-semibold">Colors</Label>
        </div>

        {showSuggestions && (
          <div className="text-xs text-success bg-success/10 p-2 rounded">
            ✓ Complementary colors generated
          </div>
        )}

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
                onClick={() => handlePresetColor(color.hue, color.lightness, color.chroma)}
                className="h-6 rounded border border-border transition-all hover:scale-110"
                style={{ backgroundColor: `oklch(${color.lightness} ${color.chroma} ${color.hue})` }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        <Separator />

        {/* Primary Color - OKLCH */}
        <div className="flex gap-3">
          {/* Vertical Color Preview */}
          <div
            className="w-8 rounded-md border border-border flex-shrink-0"
            style={{ backgroundColor: `oklch(${tokens.primaryL} ${tokens.primaryC} ${tokens.primaryH})` }}
          />

          {/* Sliders - Now using OKLCH */}
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs">Primary Hue</Label>
              <span className="text-xs text-muted-foreground">{Math.round(tokens.primaryH)}°</span>
            </div>
            <ColorSlider
              value={[tokens.primaryH]}
              onValueChange={([v]) => updateToken('primaryH', v)}
              min={0}
              max={360}
              step={1}
              sliderType="hue"
              thumbColor={`oklch(${tokens.primaryL} ${tokens.primaryC} ${tokens.primaryH})`}
            />

            <div className="flex items-center justify-between">
              <Label className="text-xs">Primary Chroma</Label>
              <span className="text-xs text-muted-foreground">{(tokens.primaryC * 100).toFixed(0)}%</span>
            </div>
            <Slider
              value={[tokens.primaryC * 100]}
              onValueChange={([v]) => updateToken('primaryC', v / 100)}
              min={0}
              max={30}
              step={1}
              className="w-full"
            />

            <div className="flex items-center justify-between">
              <Label className="text-xs">Primary Lightness</Label>
              <span className="text-xs text-muted-foreground">{(tokens.primaryL * 100).toFixed(0)}%</span>
            </div>
            <Slider
              value={[tokens.primaryL * 100]}
              onValueChange={([v]) => updateToken('primaryL', v / 100)}
              min={20}
              max={95}
              step={1}
              className="w-full"
            />
          </div>
        </div>

        <Separator />

        {/* Accent Color Recommendations */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <Label className="text-xs text-muted-foreground flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Recommended Accent Colors
            </Label>
          </div>
          <div className="grid grid-cols-6 gap-0.5">
            {getAccentRecommendations().map((recommendation, index) => (
              <button
                key={index}
                onClick={() => {
                  updateToken('accentHue', recommendation.hue);
                  updateToken('accentSat', tokens.primarySat);
                  updateToken('accentLight', tokens.primaryLight);
                }}
                className="relative overflow-hidden rounded border transition-all duration-300 hover:scale-105 group"
                title={`${recommendation.name}: ${recommendation.description}`}
              >
                <div
                  className="h-6 w-full transition-all duration-500"
                  style={{ backgroundColor: recommendation.color }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/10" />
                  <div className="absolute top-0.5 left-0.5 right-0.5">
                    <div className="text-[8px] font-medium text-white drop-shadow-sm">
                      {recommendation.name}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-0.5 text-center">
            <div className="text-[9px] text-muted-foreground">
              Click to apply
            </div>
          </div>
        </div>

        <Separator />

        {/* Accent Color */}
        <div className="flex gap-3">
          {/* Vertical Color Preview */}
          <div
            className="w-8 rounded-md border flex-shrink-0"
            style={{ backgroundColor: `hsl(${tokens.accentHue} ${tokens.accentSat}% ${tokens.accentLight}%)` }}
          />

          {/* Slider */}
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs">Accent Hue</Label>
              <span className="text-xs text-muted-foreground">{Math.round(tokens.accentHue)}°</span>
            </div>
            <ColorSlider
              value={[tokens.accentHue]}
              onValueChange={([v]) => updateToken('accentHue', v)}
              min={0}
              max={360}
              step={1}
              sliderType="hue"
              thumbColor={`hsl(${tokens.accentHue} ${tokens.accentSat}% ${tokens.accentLight}%)`}
            />
          </div>
        </div>
      </Card>

      {/* Radius Configuration */}
      <Card className="p-4 space-y-4">
        <Label className="text-sm font-semibold flex items-center gap-2">
          <Ruler className="w-4 h-4" />
          Border Radius
        </Label>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Roundness</span>
            <span className="text-xs text-muted-foreground">{tokens.radius.toFixed(2)}rem</span>
          </div>
          <Slider
            value={[tokens.radius]}
            onValueChange={([v]) => updateToken('radius', v)}
            min={0}
            max={2}
            step={0.05}
          />
          <div className="flex gap-2 mt-2">
            <div className="flex-1 h-12 bg-primary" style={{ borderRadius: `${tokens.radius}rem` }} />
            <div className="flex-1 h-12 bg-accent" style={{ borderRadius: `${tokens.radius}rem` }} />
          </div>
        </div>
      </Card>

      {/* Typography Configuration */}
      <Card className="p-4 space-y-4">
        <Label className="text-sm font-semibold flex items-center gap-2">
          <Type className="w-4 h-4" />
          Typography
        </Label>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Font Scale</span>
            <span className="text-xs text-muted-foreground">{tokens.fontScale.toFixed(2)}x</span>
          </div>
          <Slider
            value={[tokens.fontScale]}
            onValueChange={([v]) => updateToken('fontScale', v)}
            min={0.75}
            max={1.25}
            step={0.05}
          />
        </div>
      </Card>

      {/* Shadow Configuration */}
      <Card className="p-4 space-y-4">
        <Label className="text-sm font-semibold flex items-center gap-2">
          <Box className="w-4 h-4" />
          Shadows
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
          <div className="h-16 bg-card rounded-lg" style={{
            boxShadow: `0 10px 15px -3px hsl(262 15% 15% / ${0.1 * tokens.shadowIntensity})`
          }} />
        </div>
      </Card>

      {/* Spacing Configuration */}
      <Card className="p-4 space-y-4">
        <Label className="text-sm font-semibold flex items-center gap-2">
          <Space className="w-4 h-4" />
          Spacing Scale
        </Label>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Density</span>
            <span className="text-xs text-muted-foreground">{tokens.spacing.toFixed(2)}x</span>
          </div>
          <Slider
            value={[tokens.spacing]}
            onValueChange={([v]) => updateToken('spacing', v)}
            min={0.75}
            max={1.5}
            step={0.05}
          />
        </div>
      </Card>

      {/* Background Style Configuration */}
      <Card className="p-4 space-y-4">
        <Label className="text-sm font-semibold flex items-center gap-2">
          <Grid3x3 className="w-4 h-4" />
          Background Style
        </Label>
        <div className="grid grid-cols-2 gap-2">
          {(['solid', 'gradient', 'mesh', 'dots'] as const).map((style) => (
            <Button
              key={style}
              variant={tokens.backgroundStyle === style ? 'default' : 'outline'}
              size="sm"
              onClick={() => updateToken('backgroundStyle', style as any)}
              className="capitalize"
            >
              {style}
            </Button>
          ))}
        </div>
      </Card>

      {/* Border Style Configuration */}
      <Card className="p-4 space-y-4">
        <Label className="text-sm font-semibold flex items-center gap-2">
          <Square className="w-4 h-4" />
          Border Style
        </Label>
        <div className="grid grid-cols-2 gap-2">
          {(['solid', 'dashed', 'dotted', 'none'] as const).map((style) => (
            <Button
              key={style}
              variant={tokens.borderStyle === style ? 'default' : 'outline'}
              size="sm"
              onClick={() => updateToken('borderStyle', style as any)}
              className="capitalize"
            >
              {style}
            </Button>
          ))}
        </div>
        <div
          className="h-16 rounded-lg bg-card"
          style={{
            borderWidth: tokens.borderStyle === 'none' ? '0' : '2px',
            borderStyle: tokens.borderStyle === 'none' ? 'solid' : tokens.borderStyle,
            borderColor: 'var(--border)'
          }}
        />
      </Card>

      {/* Export Config */}
      <Card className="p-4 space-y-2 bg-muted/50">
        <Label className="text-xs font-semibold">CSS Variables</Label>
        <pre className="text-[10px] bg-background p-2 rounded overflow-x-auto">
{`--primary: ${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%;
--accent: ${tokens.accentHue} ${tokens.accentSat}% ${tokens.accentLight}%;
--radius: ${tokens.radius}rem;
--background-style: ${tokens.backgroundStyle};
--border-style: ${tokens.borderStyle};`}
        </pre>
      </Card>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
