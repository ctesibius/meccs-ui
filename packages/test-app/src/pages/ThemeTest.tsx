import { useTheme } from 'next-themes';
import { useDesignSystem } from '@meccs-ui/core';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Badge
} from '@meccs-ui/core';

const ThemeTest = () => {
  const { theme } = useTheme();
  const { tokens } = useDesignSystem();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Theme Test</h1>
        <p className="text-muted-foreground">
          Test theme customization and CSS variables
        </p>
      </div>

      {/* Current Theme */}
      <Card>
        <CardHeader>
          <CardTitle>Current Theme</CardTitle>
          <CardDescription>Active theme information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <span>Theme:</span>
            <Badge>{theme || 'system'}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Toggle the theme using the button in the navbar to see the OpenAI-inspired colors.
          </p>
        </CardContent>
      </Card>

      {/* Design Tokens */}
      <Card>
        <CardHeader>
          <CardTitle>Design System Tokens</CardTitle>
          <CardDescription>Current design token values</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Primary Hue:</span>
              <span className="ml-2">{tokens.primaryH}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Primary Chroma:</span>
              <span className="ml-2">{tokens.primaryC}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Primary Lightness:</span>
              <span className="ml-2">{tokens.primaryL}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Radius:</span>
              <span className="ml-2">{tokens.radius}rem</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Color Swatches */}
      <Card>
        <CardHeader>
          <CardTitle>Theme Colors</CardTitle>
          <CardDescription>OpenAI-inspired color palette</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm mb-2">Primary (Light Mode: #d9f4e4, Dark Mode: #008636)</p>
            <div className="h-12 rounded-md border" style={{ backgroundColor: 'var(--primary)' }} />
          </div>
          <div>
            <p className="text-sm mb-2">Background (Light: #ffffff, Dark: #212121)</p>
            <div className="h-12 rounded-md border" style={{ backgroundColor: 'var(--background)' }} />
          </div>
          <div>
            <p className="text-sm mb-2">Sidebar/Navbar (Light: #f9f9f9, Dark: #181818)</p>
            <div className="h-12 rounded-md border" style={{ backgroundColor: 'var(--sidebar-background)' }} />
          </div>
          <div>
            <p className="text-sm mb-2">Card (matches theme)</p>
            <div className="h-12 rounded-md border" style={{ backgroundColor: 'var(--card)' }} />
          </div>
        </CardContent>
      </Card>

      {/* CSS Variables Info */}
      <Card>
        <CardHeader>
          <CardTitle>CSS Variables</CardTitle>
          <CardDescription>All colors use CSS variables for dynamic theming</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            The library uses CSS variables defined in the root stylesheet. All components
            automatically adapt to theme changes.
          </p>
          <div className="bg-muted p-4 rounded-md font-mono text-xs">
            <p>--primary: oklch(0.94 0.127 158.1) /* Light mode */</p>
            <p>--primary: oklch(0.49 0.598 145.4) /* Dark mode */</p>
            <p>--background: oklch(1.00 0.000 158.2) /* Light */</p>
            <p>--background: oklch(0.13 0.000 158.2) /* Dark */</p>
            <p>--sidebar-background: oklch(0.98 0.000 158.2) /* Light */</p>
            <p>--sidebar-background: oklch(0.08 0.000 158.2) /* Dark */</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ThemeTest;

