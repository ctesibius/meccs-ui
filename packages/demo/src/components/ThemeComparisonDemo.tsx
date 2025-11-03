import { useState } from 'react';
import { useDesignSystem } from '@ctesibius/meccs-ui';
import { useDemoDesignSystem } from '../contexts/DemoDesignSystemContext';
import { useTheme } from 'next-themes';
import { Button } from '@ctesibius/meccs-ui';
import { Card } from '@ctesibius/meccs-ui';
import { Badge } from '@ctesibius/meccs-ui';
import { Sun, Moon, Palette, Sparkles } from 'lucide-react';

export function ThemeComparisonDemo() {
  const { tokens: brandTokens } = useDesignSystem();
  const { tokens } = useDemoDesignSystem();
  const { theme, setTheme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleThemeSwitch = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setTheme(theme === 'light' ? 'dark' : 'light');
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Palette className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-bold">Theme Comparison</h2>
          <Sparkles className="w-5 h-5 text-accent" />
        </div>
        <p className="text-muted-foreground">
          See how your color choices adapt beautifully across light and dark themes
        </p>
      </div>

      {/* Live Theme Switch Button */}
      <div className="flex justify-center mb-6">
        <Button
          onClick={handleThemeSwitch}
          className={`relative overflow-hidden transition-all duration-500 ${
            isAnimating ? 'scale-105' : ''
          }`}
          size="lg"
        >
          <div className="flex items-center gap-3">
            {theme === 'light' ? (
              <>
                <Sun className="w-5 h-5" />
                <span>Switch to Dark</span>
                <Moon className="w-4 h-4 opacity-50" />
              </>
            ) : (
              <>
                <Moon className="w-5 h-5" />
                <span>Switch to Light</span>
                <Sun className="w-4 h-4 opacity-50" />
              </>
            )}
          </div>
          {isAnimating && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          )}
        </Button>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="text-center mb-2 md:col-span-2">
          <p className="text-sm text-muted-foreground">
            Click on any theme card to switch instantly
          </p>
        </div>
        {/* Light Theme Preview */}
        <Card
          className={`overflow-hidden transition-all duration-500 cursor-pointer hover:scale-105 ${
            theme === 'light' ? 'ring-2 ring-primary/20 scale-105' : 'opacity-75 hover:opacity-90'
          }`}
          onClick={() => setTheme('light')}
        >
          <div
            className="h-32 w-full relative"
            style={{ backgroundColor: `oklch(${tokens.lightBgL || 1.0} ${tokens.lightBgC || 0.0} ${tokens.lightBgH || 0})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5" />
            <div className="absolute top-4 left-4 right-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-gray-700" />
                  <span className="text-sm font-semibold text-gray-800">Light Theme</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  Active
                </Badge>
              </div>
            </div>

            {/* Color Palette Preview */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="grid grid-cols-3 gap-2">
                <div
                  className="h-6 rounded-md border"
                  style={{ backgroundColor: `oklch(${brandTokens.primaryL || 0.6} ${brandTokens.primaryC || 0.15} ${brandTokens.primaryH || 142})` }}
                />
                <div
                  className="h-6 rounded-md border"
                  style={{ backgroundColor: `oklch(${brandTokens.accentL || 0.6} ${brandTokens.accentC || 0.15} ${brandTokens.accentH || 142})` }}
                />
                <div
                  className="h-6 rounded-md border"
                  style={{ backgroundColor: `oklch(${Math.max((tokens.lightBgL || 1.0) - 0.1, 0)} ${tokens.lightBgC || 0.0} ${tokens.lightBgH || 0})` }}
                />
              </div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-sm font-medium">Background Color</div>
            <div className="text-xs font-mono bg-muted/50 px-2 py-1 rounded">
              OKLCH({(tokens.lightBgL || 1.0).toFixed(2)}, {(tokens.lightBgC || 0.0).toFixed(2)}, {Math.round(tokens.lightBgH || 0)}°)
            </div>
          </div>
        </Card>

        {/* Dark Theme Preview */}
        <Card
          className={`overflow-hidden transition-all duration-500 cursor-pointer hover:scale-105 ${
            theme === 'dark' ? 'ring-2 ring-primary/20 scale-105' : 'opacity-75 hover:opacity-90'
          }`}
          onClick={() => setTheme('dark')}
        >
          <div
            className="h-32 w-full relative"
            style={{ backgroundColor: `oklch(${tokens.darkBgL || 0.15} ${tokens.darkBgC || 0.0} ${tokens.darkBgH || 0})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5" />
            <div className="absolute top-4 left-4 right-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-gray-300" />
                  <span className="text-sm font-semibold text-gray-200">Dark Theme</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  Active
                </Badge>
              </div>
            </div>

            {/* Color Palette Preview */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="grid grid-cols-3 gap-2">
                <div
                  className="h-6 rounded-md border"
                  style={{ backgroundColor: `oklch(${brandTokens.darkPrimaryL || 0.4} ${brandTokens.darkPrimaryC || 0.15} ${brandTokens.darkPrimaryH || 142})` }}
                />
                <div
                  className="h-6 rounded-md border"
                  style={{ backgroundColor: `oklch(${brandTokens.darkAccentL || 0.4} ${brandTokens.darkAccentC || 0.15} ${brandTokens.darkAccentH || 142})` }}
                />
                <div
                  className="h-6 rounded-md border"
                  style={{ backgroundColor: `oklch(${Math.min((tokens.darkBgL || 0.15) + 0.1, 1.0)} ${tokens.darkBgC || 0.0} ${tokens.darkBgH || 0})` }}
                />
              </div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div className="text-sm font-medium">Background Color</div>
            <div className="text-xs font-mono bg-muted/50 px-2 py-1 rounded">
              OKLCH({(tokens.darkBgL || 0.15).toFixed(2)}, {(tokens.darkBgC || 0.0).toFixed(2)}, {Math.round(tokens.darkBgH || 0)}°)
            </div>
          </div>
        </Card>
      </div>

      {/* Design Rules Explanation */}
      <div className="mt-8 p-6 bg-muted/30 rounded-lg">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Smart Design Rules
        </h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="font-medium text-primary mb-1">Warm Colors</div>
            <div className="text-muted-foreground">
              Red, orange, yellow get very subtle backgrounds in light theme for better readability.
            </div>
          </div>
          <div>
            <div className="font-medium text-accent mb-1">Cool Colors</div>
            <div className="text-muted-foreground">
              Blue, purple, cyan use balanced saturation for optimal contrast in both themes.
            </div>
          </div>
          <div>
            <div className="font-medium text-success mb-1">Green Colors</div>
            <div className="text-muted-foreground">
              Green variations get carefully tuned backgrounds that work harmoniously across themes.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
