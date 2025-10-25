import { useState } from 'react';
import { useDesignSystem } from '@/contexts/DesignSystemContext';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { Shuffle, RotateCcw, Palette, Ruler, Type, Box, Space, Grid3x3, Square } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Settings } from 'lucide-react';

const presetColors = [
  { name: 'Purple', hue: 262 },
  { name: 'Blue', hue: 217 },
  { name: 'Teal', hue: 180 },
  { name: 'Green', hue: 142 },
  { name: 'Orange', hue: 38 },
  { name: 'Red', hue: 0 },
  { name: 'Pink', hue: 330 },
  { name: 'Indigo', hue: 240 },
];

export function DesignConfigPanel() {
  const { tokens, updateToken, generateColorScheme, randomizeColors, resetDefaults } = useDesignSystem();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [open, setOpen] = useState(false);

  const handlePresetColor = (hue: number) => {
    generateColorScheme(hue);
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
          <DrawerHeader className="sticky top-0 bg-card/95 backdrop-blur-sm border-b z-10">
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
          <Button variant="outline" size="sm" onClick={randomizeColors}>
            <Shuffle className="w-3 h-3 mr-2" />
            Random
          </Button>
        </div>

        {showSuggestions && (
          <div className="text-xs text-success bg-success/10 p-2 rounded">
            ✓ Complementary colors generated
          </div>
        )}

        {/* Preset Colors */}
        <div>
          <Label className="text-xs text-muted-foreground mb-2 block">Presets</Label>
          <div className="grid grid-cols-4 gap-2">
            {presetColors.map((color) => (
              <button
                key={color.name}
                onClick={() => handlePresetColor(color.hue)}
                className="h-10 rounded-md border-2 transition-all hover:scale-110"
                style={{ backgroundColor: `hsl(${color.hue} 70% 50%)` }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        <Separator />

        {/* Primary Color */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs">Primary Hue</Label>
            <span className="text-xs text-muted-foreground">{Math.round(tokens.primaryHue)}°</span>
          </div>
          <Slider
            value={[tokens.primaryHue]}
            onValueChange={([v]) => updateToken('primaryHue', v)}
            min={0}
            max={360}
            step={1}
            className="w-full"
          />
          <div 
            className="h-8 rounded-md border"
            style={{ backgroundColor: `hsl(${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%)` }}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs">Primary Saturation</Label>
            <span className="text-xs text-muted-foreground">{Math.round(tokens.primarySat)}%</span>
          </div>
          <Slider
            value={[tokens.primarySat]}
            onValueChange={([v]) => updateToken('primarySat', v)}
            min={0}
            max={100}
            step={1}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs">Primary Lightness</Label>
            <span className="text-xs text-muted-foreground">{Math.round(tokens.primaryLight)}%</span>
          </div>
          <Slider
            value={[tokens.primaryLight]}
            onValueChange={([v]) => updateToken('primaryLight', v)}
            min={20}
            max={80}
            step={1}
          />
        </div>

        <Separator />

        {/* Accent Color */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs">Accent Hue</Label>
            <span className="text-xs text-muted-foreground">{Math.round(tokens.accentHue)}°</span>
          </div>
          <Slider
            value={[tokens.accentHue]}
            onValueChange={([v]) => updateToken('accentHue', v)}
            min={0}
            max={360}
            step={1}
          />
          <div 
            className="h-8 rounded-md border"
            style={{ backgroundColor: `hsl(${tokens.accentHue} ${tokens.accentSat}% ${tokens.accentLight}%)` }}
          />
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
            borderColor: 'hsl(var(--border))'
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
