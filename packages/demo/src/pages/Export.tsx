import { useState } from "react";
import { FloatingConfigPanel } from "../components/FloatingConfigPanel";
import { BrandingConfigPanel } from "../components/BrandingConfigPanel";
import { Button } from "@meccs-ui/core";
import { Settings, Download, Copy, Code, Package } from "lucide-react";
import { useDesignSystem } from "@meccs-ui/core";
import { Layout } from "../components/Layout";

const Export = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isBrandingConfigOpen, setIsBrandingConfigOpen] = useState(false);
  const [configuratorType, setConfiguratorType] = useState<'branding' | 'advanced'>('branding');
  const { tokens } = useDesignSystem();

  // Helper functions for CSS generation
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

  const generateCssVariables = () => {
    return `/* MECCS UI Design System Variables */
:root {
  /* Primary Colors */
  --primary: ${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%;
  --primary-foreground: 0 0% 98%;

  /* Accent Colors */
  --accent: ${tokens.accentHue} ${tokens.accentSat}% ${tokens.accentLight}%;
  --accent-foreground: 0 0% 98%;

  /* Secondary Colors */
  --secondary: 0 0% 96%;
  --secondary-foreground: 0 0% 9%;

  /* Success Colors */
  --success: 142 76% 36%;
  --success-foreground: 0 0% 98%;

  /* Warning Colors */
  --warning: 38 92% 50%;
  --warning-foreground: 0 0% 98%;

  /* Destructive Colors */
  --destructive: 0 84% 60%;
  --destructive-foreground: 0 0% 98%;

  /* Background Colors */
  --background-light: ${tokens.lightBgHue} ${tokens.lightBgSat}% ${tokens.lightBgLight}%;
  --background-dark: ${tokens.darkBgHue} ${tokens.darkBgSat}% ${tokens.darkBgLight}%;
  --background: var(--background-light);

  /* Card Colors */
  --card: 0 0% 100%;
  --card-foreground: 0 0% 3.9%;

  /* Popover Colors */
  --popover: 0 0% 100%;
  --popover-foreground: 0 0% 3.9%;

  /* Muted Colors */
  --muted: 0 0% 96%;
  --muted-foreground: 0 0% 45.1%;

  /* Border Colors */
  --border: 0 0% 89.8%;
  --input: 0 0% 89.8%;

  /* Ring Colors */
  --ring: ${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%;

  /* Radius */
  --radius: ${tokens.borderRadius}px;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
}

.dark {
  --background: var(--background-dark);
  --foreground: 0 0% 98%;
  --card: 0 0% 3.9%;
  --card-foreground: 0 0% 98%;
  --popover: 0 0% 3.9%;
  --popover-foreground: 0 0% 98%;
  --primary-foreground: 0 0% 9%;
  --secondary: 0 0% 14.9%;
  --secondary-foreground: 0 0% 98%;
  --muted: 0 0% 14.9%;
  --muted-foreground: 0 0% 63.9%;
  --accent: 0 0% 14.9%;
  --accent-foreground: 0 0% 98%;
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 0 0% 98%;
  --border: 0 0% 14.9%;
  --input: 0 0% 14.9%;
  --ring: ${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%;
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

  return (
    <Layout
      configuratorType={configuratorType}
      onBrandingClick={() => {
        setConfiguratorType('branding');
        setIsBrandingConfigOpen(true);
        setIsPanelOpen(false);
      }}
      onAdvancedClick={() => {
        setConfiguratorType('advanced');
        setIsPanelOpen(true);
        setIsBrandingConfigOpen(false);
      }}
    >
      {/* Branding Config Panel */}
      <BrandingConfigPanel isOpen={isBrandingConfigOpen} onToggle={setIsBrandingConfigOpen} />

      {/* Floating Config Panel */}
      <FloatingConfigPanel isOpen={isPanelOpen} onToggle={setIsPanelOpen} />

        {/* Export Page Content */}
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Package className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold">Export Your Design System</h1>
              <Download className="w-8 h-8 text-accent" />
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              Configure your design system using the settings panel, then export the CSS to implement in your SaaS application.
              Get production-ready CSS variables and utility classes.
            </p>
            <div className="flex gap-3 justify-center">
              <Button onClick={() => setIsPanelOpen(true)}>
                <Settings className="w-4 h-4 mr-2" />
                Configure Design System
              </Button>
            </div>
          </div>

          {/* Export Options */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* CSS Variables Export */}
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-6">
                <Code className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-semibold">CSS Variables</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Export your custom color scheme, spacing, and design tokens as CSS custom properties.
                Perfect for integrating with existing CSS frameworks or custom stylesheets.
              </p>
              <div className="space-y-3">
                <Button
                  onClick={() => copyToClipboard(generateCssVariables())}
                  className="w-full"
                  size="lg"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy CSS Variables
                </Button>
                <Button
                  variant="outline"
                  onClick={() => downloadCss(generateCssVariables(), 'meccs-ui-variables.css')}
                  className="w-full"
                  size="lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download CSS Variables
                </Button>
              </div>
            </div>

            {/* Complete CSS Export */}
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-6">
                <Package className="w-6 h-6 text-accent" />
                <h2 className="text-2xl font-semibold">Complete CSS File</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Get a complete index.css file with Tailwind integration, components, and utilities ready for production.
                Perfect for starting new projects or complete design system implementation.
              </p>
              <div className="space-y-3">
                <Button
                  onClick={() => copyToClipboard(generateSampleIndexCss())}
                  className="w-full"
                  size="lg"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Complete CSS
                </Button>
                <Button
                  variant="outline"
                  onClick={() => downloadCss(generateSampleIndexCss(), 'index.css')}
                  className="w-full"
                  size="lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Complete CSS
                </Button>
              </div>
            </div>
          </div>

          {/* Implementation Guide */}
          <div className="card p-8 bg-muted/30">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Package className="w-6 h-6" />
              Implementation Guide
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold mb-3 text-lg">1. Install Package</h3>
                <div className="bg-background p-4 rounded-lg font-mono text-sm border">
                  npm install meccs-ui
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Install the MECCS UI package in your project
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-lg">2. Import CSS</h3>
                <div className="bg-background p-4 rounded-lg font-mono text-sm border">
                  import 'meccs-ui/dist/index.css'
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Import the CSS file in your main application file
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-lg">3. Use Classes</h3>
                <div className="bg-background p-4 rounded-lg font-mono text-sm border">
                  &lt;button className="btn-primary"&gt;
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Use the utility classes in your components
                </p>
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6 text-center">Live Preview</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card p-6">
                <h3 className="font-semibold mb-4">Current Color Scheme</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded border"
                      style={{ backgroundColor: `hsl(${tokens.primaryHue} ${tokens.primarySat}% ${tokens.primaryLight}%)` }}
                    />
                    <div>
                      <div className="font-medium">Primary</div>
                      <div className="text-sm text-muted-foreground">
                        HSL({Math.round(tokens.primaryHue)}°, {Math.round(tokens.primarySat)}%, {Math.round(tokens.primaryLight)}%)
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded border"
                      style={{ backgroundColor: `hsl(${tokens.accentHue} ${tokens.accentSat}% ${tokens.accentLight}%)` }}
                    />
                    <div>
                      <div className="font-medium">Accent</div>
                      <div className="text-sm text-muted-foreground">
                        HSL({Math.round(tokens.accentHue)}°, {Math.round(tokens.accentSat)}%, {Math.round(tokens.accentLight)}%)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card p-6">
                <h3 className="font-semibold mb-4">Background Colors</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded border"
                      style={{ backgroundColor: `hsl(${tokens.lightBgHue} ${tokens.lightBgSat}% ${tokens.lightBgLight}%)` }}
                    />
                    <div>
                      <div className="font-medium">Light Theme</div>
                      <div className="text-sm text-muted-foreground">
                        HSL({Math.round(tokens.lightBgHue)}°, {Math.round(tokens.lightBgSat)}%, {Math.round(tokens.lightBgLight)}%)
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded border"
                      style={{ backgroundColor: `hsl(${tokens.darkBgHue} ${tokens.darkBgSat}% ${tokens.darkBgLight}%)` }}
                    />
                    <div>
                      <div className="font-medium">Dark Theme</div>
                      <div className="text-sm text-muted-foreground">
                        HSL({Math.round(tokens.darkBgHue)}°, {Math.round(tokens.darkBgSat)}%, {Math.round(tokens.darkBgLight)}%)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </Layout>
  );
};

export default Export;
