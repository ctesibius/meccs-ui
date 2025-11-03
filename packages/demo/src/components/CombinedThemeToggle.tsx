import { useState } from 'react';
import { useDesignSystem } from '@ctesibius/meccs-ui';
import { useDemoDesignSystem } from '../contexts/DemoDesignSystemContext';
import { useTheme } from 'next-themes';
import { Button } from '@ctesibius/meccs-ui';
import { Badge } from '@ctesibius/meccs-ui';
import { Sun, Moon, ArrowRight, Monitor } from 'lucide-react';

export function CombinedThemeToggle() {
  const { tokens: brandTokens } = useDesignSystem();
  const { tokens } = useDemoDesignSystem();
  const { theme, setTheme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  const [hoveredSide, setHoveredSide] = useState<'light' | 'dark' | null>(null);

  const handleThemeSwitch = () => {
    setIsAnimating(true);
    setTimeout(() => {
      if (theme === 'light') {
        setTheme('dark');
      } else if (theme === 'dark') {
        setTheme('system');
      } else {
        setTheme('light');
      }
      setIsAnimating(false);
    }, 400);
  };

  const handleDragToggle = (newTheme: 'light' | 'dark') => {
    setIsAnimating(true);
    setTimeout(() => {
      setTheme(newTheme);
      setIsAnimating(false);
    }, 250);
  };

  return (
    <div className="w-full">
      {/* Compact Combined Theme Container */}
      <div className="relative overflow-hidden rounded-xl border border-border/50 shadow-lg">
        {/* Horizontal Layout */}
        <div className="relative h-[200px] flex">
          {/* Light Theme Section */}
          <div
            className={`flex-1 relative overflow-hidden cursor-pointer group transition-all duration-500 ease-in-out ${
              hoveredSide === 'light' ? 'scale-105 z-10' : ''
            } ${isAnimating ? 'animate-pulse' : ''}`}
            onClick={() => handleDragToggle('light')}
            onMouseEnter={() => setHoveredSide('light')}
            onMouseLeave={() => setHoveredSide(null)}
            style={{
              backgroundColor: `oklch(${tokens.lightBgL || 0.98} ${tokens.lightBgC || 0.0} ${tokens.lightBgH || 0})`,
              clipPath: theme === 'light' ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' : theme === 'dark' ? 'polygon(0 0, 40% 0, 60% 100%, 0 100%)' : 'polygon(0 0, 40% 0, 60% 100%, 0 100%)',
              transform: hoveredSide === 'light' ? 'scale(1.02)' : 'scale(1)',
              zIndex: hoveredSide === 'light' ? 10 : 1
            }}
          >
            {/* Gradient Overlay for Transparent Effect */}
            {theme === 'light' && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to left, transparent 0%, rgba(255, 255, 255, 0.2) 20%, rgba(255, 255, 255, 0.4) 100%)'
                }}
              />
            )}

            {/* Light Theme Content */}
            <div
              className="absolute inset-0 p-4"
            style={{
              opacity: theme === 'light' ? 1 : 1,
              maskImage: theme === 'dark' || theme === 'system' ? 'linear-gradient(to left, transparent 0%, rgba(0, 0, 0, 0.5) 50%, black 100%)' : 'none',
              WebkitMaskImage: theme === 'dark' || theme === 'system' ? 'linear-gradient(to left, transparent 0%, rgba(0, 0, 0, 0.5) 50%, black 100%)' : 'none'
            }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-gray-700" />
                  <h3 className="text-sm font-bold text-gray-800">Light</h3>
                </div>
                <Badge
                  variant={theme === 'light' ? 'default' : 'secondary'}
                  className="text-xs px-1.5 py-0.5"
                >
                  {theme === 'light' ? 'Active' : theme === 'system' ? 'System' : 'Inactive'}
                </Badge>
              </div>

              {/* Compact Color Palette - Light Mode */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="space-y-1">
                  <div
                    className="h-8 rounded border border-gray-200 shadow-sm"
                    style={{ backgroundColor: `oklch(${brandTokens.primaryL || 0.75} ${brandTokens.primaryC || 0.15} ${brandTokens.primaryH || 240})` }}
                    title={`Primary: oklch(${brandTokens.primaryL}, ${brandTokens.primaryC}, ${brandTokens.primaryH})`}
                  />
                  <div className="text-[10px] font-mono text-gray-600 text-center leading-tight">
                    {brandTokens.primaryL?.toFixed(2) || '0.75'}, {brandTokens.primaryC?.toFixed(2) || '0.15'}, {Math.round(brandTokens.primaryH || 240)}°
                  </div>
                </div>
                <div className="space-y-1">
                  <div
                    className="h-8 rounded border border-gray-200 shadow-sm"
                    style={{ backgroundColor: `oklch(${brandTokens.accentL || 0.70} ${brandTokens.accentC || 0.20} ${brandTokens.accentH || 280})` }}
                    title={`Accent: oklch(${brandTokens.accentL}, ${brandTokens.accentC}, ${brandTokens.accentH})`}
                  />
                  <div className="text-[10px] font-mono text-gray-600 text-center leading-tight">
                    {brandTokens.accentL?.toFixed(2) || '0.70'}, {brandTokens.accentC?.toFixed(2) || '0.20'}, {Math.round(brandTokens.accentH || 280)}°
                  </div>
                </div>
              </div>

              {/* Compact Background Info */}
              <div className="bg-white/80 backdrop-blur-sm rounded p-2 border border-gray-200">
                <div className="text-xs font-medium text-gray-800 mb-1">Background</div>
                <div className="text-xs font-mono text-gray-600">
                  OKLCH({(tokens.lightBgL || 0.98).toFixed(2)}, {(tokens.lightBgC || 0.0).toFixed(2)}, {Math.round(tokens.lightBgH || 0)}°)
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Dark Theme Section */}
          <div
            className={`flex-1 relative overflow-hidden cursor-pointer group transition-all duration-500 ease-in-out ${
              hoveredSide === 'dark' ? 'scale-105 z-10' : ''
            } ${isAnimating ? 'animate-pulse' : ''}`}
            onClick={() => handleDragToggle('dark')}
            onMouseEnter={() => setHoveredSide('dark')}
            onMouseLeave={() => setHoveredSide(null)}
            style={{
              backgroundColor: `oklch(${tokens.darkBgL || 0.13} ${tokens.darkBgC || 0.0} ${tokens.darkBgH || 0})`,
              clipPath: theme === 'dark' ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' : theme === 'system' ? 'polygon(60% 0, 100% 0, 100% 100%, 40% 100%)' : 'polygon(60% 0, 100% 0, 100% 100%, 40% 100%)',
              transform: hoveredSide === 'dark' ? 'scale(1.02)' : 'scale(1)',
              zIndex: hoveredSide === 'dark' ? 10 : 1
            }}
          >
            {/* Gradient Overlay for Transparent Effect */}
            {theme === 'dark' && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.3) 20%, rgba(0, 0, 0, 0.6) 100%)'
                }}
              />
            )}

            {/* Dark Theme Content */}
            <div
              className="absolute inset-0 p-4"
            style={{
              opacity: theme === 'dark' ? 1 : 1,
              maskImage: theme === 'light' || theme === 'system' ? 'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.5) 50%, black 100%)' : 'none',
              WebkitMaskImage: theme === 'light' || theme === 'system' ? 'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.5) 50%, black 100%)' : 'none'
            }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-gray-300" />
                  <h3 className="text-sm font-bold text-gray-200">Dark</h3>
                </div>
                <Badge
                  variant={theme === 'dark' || theme === 'system' ? 'default' : 'secondary'}
                  className="text-xs px-1.5 py-0.5"
                >
                  {theme === 'dark' ? 'Active' : theme === 'system' ? 'Active' : 'Inactive'}
                </Badge>
              </div>

              {/* Compact Color Palette - Dark Mode */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="space-y-1">
                  <div
                    className="h-8 rounded border border-gray-600 shadow-sm"
                    style={{ backgroundColor: `oklch(${brandTokens.darkPrimaryL || 0.60} ${brandTokens.darkPrimaryC || 0.25} ${brandTokens.darkPrimaryH || 240})` }}
                    title={`Primary: oklch(${brandTokens.darkPrimaryL}, ${brandTokens.darkPrimaryC}, ${brandTokens.darkPrimaryH})`}
                  />
                  <div className="text-[10px] font-mono text-gray-400 text-center leading-tight">
                    {brandTokens.darkPrimaryL?.toFixed(2) || '0.60'}, {brandTokens.darkPrimaryC?.toFixed(2) || '0.25'}, {Math.round(brandTokens.darkPrimaryH || 240)}°
                  </div>
                </div>
                <div className="space-y-1">
                  <div
                    className="h-8 rounded border border-gray-600 shadow-sm"
                    style={{ backgroundColor: `oklch(${brandTokens.darkAccentL || 0.65} ${brandTokens.darkAccentC || 0.22} ${brandTokens.darkAccentH || 280})` }}
                    title={`Accent: oklch(${brandTokens.darkAccentL}, ${brandTokens.darkAccentC}, ${brandTokens.darkAccentH})`}
                  />
                  <div className="text-[10px] font-mono text-gray-400 text-center leading-tight">
                    {brandTokens.darkAccentL?.toFixed(2) || '0.65'}, {brandTokens.darkAccentC?.toFixed(2) || '0.22'}, {Math.round(brandTokens.darkAccentH || 280)}°
                  </div>
                </div>
              </div>

              {/* Compact Background Info */}
              <div className="bg-gray-800/80 backdrop-blur-sm rounded p-2 border border-gray-600">
                <div className="text-xs font-medium text-gray-200 mb-1">Background</div>
                <div className="text-xs font-mono text-gray-400">
                  OKLCH({(tokens.darkBgL || 0.15).toFixed(2)}, {(tokens.darkBgC || 0.0).toFixed(2)}, {Math.round(tokens.darkBgH || 0)}°)
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Vertical Divider Line */}
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-transparent via-border to-transparent transition-all duration-500 ${
              isAnimating ? 'opacity-100 scale-y-110' : 'opacity-50'
            }`} />
            <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-background border border-border rounded-full flex items-center justify-center shadow-md transition-all duration-400 ${
              isAnimating ? 'scale-110 rotate-180' : 'scale-100 rotate-0'
            }`}>
              <ArrowRight className={`w-3 h-3 text-muted-foreground transition-all duration-400 ${
                isAnimating ? 'rotate-180' : 'rotate-90'
              }`} />
            </div>
          </div>
        </div>

        {/* Compact Bottom Controls */}
        <div className="bg-card/95 backdrop-blur-sm border-t p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-xs text-muted-foreground">
                Click either side to switch
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-xs text-muted-foreground">Live</span>
              </div>
            </div>

            <Button
              onClick={handleThemeSwitch}
              className={`relative overflow-hidden transition-all duration-500 ${
                isAnimating ? 'scale-105 shadow-md' : 'scale-100'
              }`}
              size="sm"
            >
              <div className="flex items-center gap-1.5">
                {theme === 'light' ? (
                  <>
                    <Sun className={`w-3 h-3 transition-all duration-400 ${
                      isAnimating ? 'rotate-180 scale-110' : 'rotate-0 scale-100'
                    }`} />
                    <span className="text-xs transition-all duration-300">To Dark</span>
                    <Moon className={`w-2.5 h-2.5 transition-all duration-400 ${
                      isAnimating ? 'opacity-100 scale-110' : 'opacity-50 scale-100'
                    }`} />
                  </>
                ) : theme === 'dark' ? (
                  <>
                    <Moon className={`w-3 h-3 transition-all duration-400 ${
                      isAnimating ? 'rotate-180 scale-110' : 'rotate-0 scale-100'
                    }`} />
                    <span className="text-xs transition-all duration-300">To System</span>
                    <Monitor className={`w-2.5 h-2.5 transition-all duration-400 ${
                      isAnimating ? 'opacity-100 scale-110' : 'opacity-50 scale-100'
                    }`} />
                  </>
                ) : (
                  <>
                    <Monitor className={`w-3 h-3 transition-all duration-400 ${
                      isAnimating ? 'rotate-180 scale-110' : 'rotate-0 scale-100'
                    }`} />
                    <span className="text-xs transition-all duration-300">To Light</span>
                    <Sun className={`w-2.5 h-2.5 transition-all duration-400 ${
                      isAnimating ? 'opacity-100 scale-110' : 'opacity-50 scale-100'
                    }`} />
                  </>
                )}
              </div>
              {isAnimating && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
