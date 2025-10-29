import { useState } from "react";
import React from "react";
import { FloatingConfigPanel } from "../components/FloatingConfigPanel";
import { BrandingConfigPanel } from "../components/BrandingConfigPanel";
import { TabsShowcase } from "../components/showcase/TabsShowcase";
import { ButtonShowcase } from "../components/showcase/ButtonShowcase";
import { AccordionShowcase } from "../components/showcase/AccordionShowcase";
import { ToggleShowcase } from "../components/showcase/ToggleShowcase";
import { SwitchShowcase } from "../components/showcase/SwitchShowcase";
import { InputShowcase } from "../components/showcase/InputShowcase";
import { BreadcrumbShowcase } from "../components/showcase/BreadcrumbShowcase";
import { DropdownShowcase } from "../components/showcase/DropdownShowcase";
import { SelectShowcase } from "../components/showcase/SelectShowcase";
import { SliderShowcase } from "../components/showcase/SliderShowcase";
import { Button } from "@meccs-ui/core";
import { Settings, Package, ChevronRight, Home, HomeIcon } from "lucide-react";
import { useDesignSystem } from "@meccs-ui/core";
import { Layout } from "../components/Layout";
import { Card } from "@meccs-ui/core";
import { Badge } from "@meccs-ui/core";
import { Separator } from "@meccs-ui/core";
import { ScrollArea } from "@meccs-ui/core";
import { Input } from "@meccs-ui/core";
import { Label } from "@meccs-ui/core";
import { Switch } from "@meccs-ui/core";
import { Checkbox } from "@meccs-ui/core";
import { RadioGroup, RadioGroupItem } from "@meccs-ui/core";
import { Slider } from "@meccs-ui/core";
import { Progress } from "@meccs-ui/core";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@meccs-ui/core";
import { Avatar, AvatarFallback, AvatarImage } from "@meccs-ui/core";
import { Alert, AlertDescription, AlertTitle } from "@meccs-ui/core";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@meccs-ui/core";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@meccs-ui/core";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@meccs-ui/core";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@meccs-ui/core";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@meccs-ui/core";
import { toast } from "sonner";
import { Toggle } from "@meccs-ui/core";
import { Skeleton } from "@meccs-ui/core";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@meccs-ui/core";
import { Popover, PopoverContent, PopoverTrigger } from "@meccs-ui/core";
import { Textarea } from "@meccs-ui/core";
import { Field, FieldLabel, FieldControl, FieldDescription, FieldError } from "@meccs-ui/core";
import { Fieldset, FieldsetLegend } from "@meccs-ui/core";
import { Group, GroupItem, GroupSeparator } from "@meccs-ui/core";
import { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldIncrement, NumberFieldDecrement } from "@meccs-ui/core";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@meccs-ui/core";
// Removed CodeModal - using library Dialog instead
import {
  Play, Pause, Heart, Star, Sparkles, Zap, Rocket, Bell, User, Mail, Lock, Search, Upload,
  AlertCircle, CheckCircle2, Info, XCircle, Loader2, ChevronDown, Menu, Calendar, Trash2,
  Edit, Bold, Italic, Plus, Minus, Eye, EyeOff, Copy, Download, Share, MoreHorizontal, Code,
  Globe, Settings as SettingsIcon, Shield, HelpCircle, Folder, FileText, Code2, Printer, Save
} from "lucide-react";

interface ComponentCategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  components: ComponentItem[];
}

interface ComponentItem {
  id: string;
  name: string;
  description: string;
}

const componentCategories: ComponentCategory[] = [
  {
    id: "buttons",
    name: "Buttons",
    icon: Package,
    components: [
      { id: "button", name: "Button", description: "Primary action buttons" },
      { id: "toggle", name: "Toggle", description: "Toggle buttons and switches" },
      { id: "icon-button", name: "Icon Button", description: "Buttons with icons only" }
    ]
  },
  {
    id: "inputs",
    name: "Inputs",
    icon: Edit,
    components: [
      { id: "input", name: "Input", description: "Text input fields" },
      { id: "textarea", name: "Textarea", description: "Multi-line text input" },
      { id: "select", name: "Select", description: "Dropdown selection" },
      { id: "checkbox", name: "Checkbox", description: "Checkbox inputs" },
      { id: "radio", name: "Radio Group", description: "Radio button groups" },
      { id: "switch", name: "Switch", description: "Toggle switches" },
      { id: "slider", name: "Slider", description: "Range sliders" },
      { id: "number-field", name: "NumberField", description: "Number input with controls" },
      { id: "field", name: "Field", description: "Structured form fields" },
      { id: "fieldset", name: "Fieldset", description: "Grouped form fields" },
      { id: "group", name: "Group", description: "Connected form elements" }
    ]
  },
  {
    id: "display",
    name: "Display",
    icon: Eye,
    components: [
      { id: "card", name: "Card", description: "Content containers" },
      { id: "badge", name: "Badge", description: "Status indicators" },
      { id: "avatar", name: "Avatar", description: "User profile images" },
      { id: "progress", name: "Progress", description: "Progress bars" },
      { id: "skeleton", name: "Skeleton", description: "Loading placeholders" },
      { id: "separator", name: "Separator", description: "Visual dividers" }
    ]
  },
  {
    id: "navigation",
    name: "Navigation",
    icon: Menu,
    components: [
      { id: "tabs", name: "Tabs", description: "Tab navigation" },
      { id: "accordion", name: "Accordion", description: "Collapsible content" },
      { id: "breadcrumb", name: "Breadcrumb", description: "Navigation trail" },
      { id: "pagination", name: "Pagination", description: "Page navigation" }
    ]
  },
  {
    id: "overlays",
    name: "Overlays",
    icon: MoreHorizontal,
    components: [
      { id: "dialog", name: "Dialog", description: "Modal dialogs" },
      { id: "alert-dialog", name: "Alert Dialog", description: "Confirmation dialogs" },
      { id: "popover", name: "Popover", description: "Floating content" },
      { id: "tooltip", name: "Tooltip", description: "Hover information" },
      { id: "dropdown", name: "Dropdown Menu", description: "Context menus" }
    ]
  },
  {
    id: "feedback",
    name: "Feedback",
    icon: Bell,
    components: [
      { id: "alert", name: "Alert", description: "Status messages" },
      { id: "toast", name: "Toast", description: "Notification toasts" }
    ]
  },
  {
    id: "data",
    name: "Data",
    icon: Package,
    components: [
      { id: "table", name: "Table", description: "Data tables" },
      { id: "scroll-area", name: "Scroll Area", description: "Custom scrollbars" }
    ]
  }
];

const Components = () => {
  const [selectedCategory, setSelectedCategory] = useState("buttons");
  const [selectedComponent, setSelectedComponent] = useState("button");
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isBrandingConfigOpen, setIsBrandingConfigOpen] = useState(false);
  const [configuratorType, setConfiguratorType] = useState<'branding' | 'advanced'>('branding');
  const [searchQuery, setSearchQuery] = useState("");
  const { tokens, updateToken } = useDesignSystem();
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  // Local component configuration state
  const [localConfig, setLocalConfig] = useState({
    primaryH: tokens.primaryH,
    primaryC: tokens.primaryC,
    primaryL: tokens.primaryL,
    radius: tokens.radius,
    shadowIntensity: tokens.shadowIntensity,
      // Shadow settings
      shadowBlur: 8,
      shadowSpread: 0,
      shadowColor: '#000000',
    // Flowing effects
    flowingIntensity: 0,
    flowingSpeed: 1,
    // 3D effects
    transform3d: false,
    perspective: 1000,
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    // Animation settings
    animationDuration: 0.2,
    animationEasing: 'ease',
    animationType: 'none',
    hoverScale: 1.05,
    hoverRotate: 0,
  });

  // Update local config when tokens change
  React.useEffect(() => {
    setLocalConfig(prev => ({
      ...prev,
      primaryH: tokens.primaryH,
      primaryC: tokens.primaryC,
      primaryL: tokens.primaryL,
      radius: tokens.radius,
      shadowIntensity: tokens.shadowIntensity,
    }));
  }, [tokens]);

  // Generate CSS code for components
  const generateInputCSS = () => {
    const primaryColor = `oklch(${localConfig.primaryL} ${localConfig.primaryC} ${localConfig.primaryH})`;
    const radius = `${localConfig.radius}rem`;

    return `/* Input Component CSS - OKLCH */
.input {
  display: flex;
  height: 2.5rem;
  width: 100%;
  border-radius: ${radius};
  border: 1px solid oklch(0.9 0.0 0);
  background-color: oklch(1.0 0.0 0);
  padding: 0 0.75rem;
  font-size: 0.875rem;
  transition: all 0.2s;
}

.input:focus {
  outline: none;
  border-color: ${primaryColor};
  box-shadow: 0 0 0 2px color-mix(in oklch, ${primaryColor} 20%, transparent);
}

.input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.input::placeholder {
  color: oklch(0.45 0.0 0);
}`;
  };

  const generateCardCSS = () => {
    const radius = `${localConfig.radius}rem`;

    return `/* Card Component CSS - OKLCH */
.card {
  border-radius: ${radius};
  border: 1px solid oklch(0.9 0.0 0);
  background-color: oklch(1.0 0.0 0);
  box-shadow: 0 1px 3px 0 color-mix(in oklch, oklch(0.15 0.0 0) 10%, transparent);
  padding: 1.5rem;
}

.card-header {
  margin-bottom: 1rem;
}

.card-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.card-description {
  color: oklch(0.45 0.0 0);
  font-size: 0.875rem;
}`;
  };

  const generateButtonCSS = () => {
    const primaryColor = `oklch(${localConfig.primaryL} ${localConfig.primaryC} ${localConfig.primaryH})`;
    const primaryHover = `oklch(${Math.max(localConfig.primaryL - 0.1, 0)} ${localConfig.primaryC} ${localConfig.primaryH})`;
    const radius = `${localConfig.radius}rem`;
    const shadowBlur = `${localConfig.shadowBlur}px`;
    const shadowSpread = `${localConfig.shadowSpread}px`;
    const shadowColor = localConfig.shadowColor;
    const animationDuration = `${localConfig.animationDuration}s`;
    const animationEasing = localConfig.animationEasing;
    const hoverScale = localConfig.hoverScale;
    const hoverRotate = `${localConfig.hoverRotate}deg`;
    const perspective = `${localConfig.perspective}px`;
    const rotateX = `${localConfig.rotateX}deg`;
    const rotateY = `${localConfig.rotateY}deg`;
    const rotateZ = `${localConfig.rotateZ}deg`;
    const flowingIntensity = localConfig.flowingIntensity;
    const flowingSpeed = `${localConfig.flowingSpeed}s`;

    return `/* Button Component CSS - OKLCH */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${radius};
  font-size: 0.875rem;
  font-weight: 500;
  transition: all ${animationDuration} ${animationEasing};
  border: 1px solid transparent;
  cursor: pointer;
  text-decoration: none;
  box-shadow: 0 0 ${shadowBlur} ${shadowSpread} ${shadowColor};
  ${localConfig.transform3d ? `transform: perspective(${perspective}) rotateX(${rotateX}) rotateY(${rotateY}) rotateZ(${rotateZ});` : ''}
  ${flowingIntensity > 0 ? `animation: flowing ${flowingSpeed} ease-in-out infinite;` : ''}
}

/* Primary Button */
.btn-primary {
  background-color: ${primaryColor};
  color: oklch(0.98 0.0 0);
  box-shadow: 0 1px 2px 0 color-mix(in oklch, oklch(0.15 0.0 0) 5%, transparent), 0 0 ${shadowBlur} ${shadowSpread} ${shadowColor};
}

.btn-primary:hover {
  background-color: ${primaryHover};
  box-shadow: 0 4px 6px -1px color-mix(in oklch, oklch(0.15 0.0 0) 10%, transparent), 0 0 ${shadowBlur} ${shadowSpread} ${shadowColor};
  transform: scale(${hoverScale}) rotate(${hoverRotate});
}

/* Secondary Button */
.btn-secondary {
  background-color: oklch(0.96 0.0 0);
  color: oklch(0.09 0.0 0);
  border-color: oklch(0.9 0.0 0);
  box-shadow: 0 0 ${shadowBlur} ${shadowSpread} ${shadowColor};
}

.btn-secondary:hover {
  background-color: oklch(0.94 0.0 0);
  transform: scale(${hoverScale}) rotate(${hoverRotate});
}

/* Outline Button */
.btn-outline {
  background-color: transparent;
  color: ${primaryColor};
  border-color: ${primaryColor};
  box-shadow: 0 0 ${shadowBlur} ${shadowSpread} ${shadowColor};
}

.btn-outline:hover {
  background-color: ${primaryColor};
  color: oklch(0.98 0.0 0);
  transform: scale(${hoverScale}) rotate(${hoverRotate});
}

/* Ghost Button */
.btn-ghost {
  background-color: transparent;
  color: ${primaryColor};
  box-shadow: 0 0 ${shadowBlur} ${shadowSpread} ${shadowColor};
}

.btn-ghost:hover {
  background-color: color-mix(in oklch, ${primaryColor} 10%, transparent);
  transform: scale(${hoverScale}) rotate(${hoverRotate});
}

/* Destructive Button */
.btn-destructive {
  background-color: oklch(0.6 0.15 25);
  color: oklch(0.98 0.0 0);
  box-shadow: 0 0 ${shadowBlur} ${shadowSpread} ${shadowColor};
}

.btn-destructive:hover {
  background-color: oklch(0.55 0.15 25);
  transform: scale(${hoverScale}) rotate(${hoverRotate});
}

/* Link Button */
.btn-link {
  background-color: transparent;
  color: ${primaryColor};
  text-decoration: underline;
  padding: 0;
  box-shadow: none;
}

.btn-link:hover {
  transform: scale(${hoverScale}) rotate(${hoverRotate});
}

/* Button Sizes */
.btn-sm {
  height: 2rem;
  padding: 0 0.75rem;
  font-size: 0.75rem;
}

.btn-default {
  height: 2.5rem;
  padding: 0 1rem;
}

.btn-lg {
  height: 2.75rem;
  padding: 0 2rem;
  font-size: 1rem;
}

.btn-icon {
  height: 2.5rem;
  width: 2.5rem;
  padding: 0;
}

/* Disabled State */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
  transform: none;
}

/* Flowing Animation */
${flowingIntensity > 0 ? `
@keyframes flowing {
  0%, 100% {
    transform: ${localConfig.transform3d ? `perspective(${perspective}) rotateX(${rotateX}) rotateY(${rotateY}) rotateZ(${rotateZ})` : 'none'}
                 translateY(0px)
                 scale(${1 + flowingIntensity * 0.01});
  }
  50% {
    transform: ${localConfig.transform3d ? `perspective(${perspective}) rotateX(${rotateX}) rotateY(${rotateY}) rotateZ(${rotateZ})` : 'none'}
                 translateY(-${flowingIntensity}px)
                 scale(${1 + flowingIntensity * 0.02});
  }
}
` : ''}`;
  };

  // Apply local configuration as CSS overrides (not system changes)
  const applyLocalConfig = () => {
    const root = document.documentElement;
    // Apply as CSS custom properties that override the system values
    root.style.setProperty('--primary-override', `oklch(${localConfig.primaryL} ${localConfig.primaryC} ${localConfig.primaryH})`);
    root.style.setProperty('--primary-hover-override', `oklch(${Math.max(localConfig.primaryL - 0.1, 0)} ${localConfig.primaryC} ${localConfig.primaryH})`);
    root.style.setProperty('--radius-override', `${localConfig.radius}rem`);

    // Shadow overrides
    root.style.setProperty('--shadow-blur-override', `${localConfig.shadowBlur}px`);
    root.style.setProperty('--shadow-spread-override', `${localConfig.shadowSpread}px`);
    root.style.setProperty('--shadow-color-override', localConfig.shadowColor);

    // Flowing effects
    root.style.setProperty('--flowing-intensity-override', `${localConfig.flowingIntensity}`);
    root.style.setProperty('--flowing-speed-override', `${localConfig.flowingSpeed}s`);

    // 3D effects
    root.style.setProperty('--perspective-override', `${localConfig.perspective}px`);
    root.style.setProperty('--rotate-x-override', `${localConfig.rotateX}deg`);
    root.style.setProperty('--rotate-y-override', `${localConfig.rotateY}deg`);
    root.style.setProperty('--rotate-z-override', `${localConfig.rotateZ}deg`);

    // Animation settings
    root.style.setProperty('--animation-duration-override', `${localConfig.animationDuration}s`);
    root.style.setProperty('--animation-easing-override', localConfig.animationEasing);
    root.style.setProperty('--hover-scale-override', `${localConfig.hoverScale}`);
    root.style.setProperty('--hover-rotate-override', `${localConfig.hoverRotate}deg`);

  };

  // Reset to system configuration
  const resetToSystemConfig = () => {
    setLocalConfig(prev => ({
      ...prev,
      primaryH: tokens.primaryH,
      primaryC: tokens.primaryC,
      primaryL: tokens.primaryL,
      radius: tokens.radius,
      shadowIntensity: tokens.shadowIntensity,
      // Reset to defaults
      shadowBlur: 8,
      shadowSpread: 0,
      shadowColor: '#000000',
      flowingIntensity: 0,
      flowingSpeed: 1,
      transform3d: false,
      perspective: 1000,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      animationDuration: 0.2,
      animationEasing: 'ease',
      animationType: 'none',
      hoverScale: 1.05,
      hoverRotate: 0,
    }));
    // Clear overrides
    const root = document.documentElement;
    root.style.removeProperty('--primary-override');
    root.style.removeProperty('--primary-hover-override');
    root.style.removeProperty('--radius-override');
    root.style.removeProperty('--shadow-blur-override');
    root.style.removeProperty('--shadow-spread-override');
    root.style.removeProperty('--shadow-color-override');
    root.style.removeProperty('--flowing-intensity-override');
    root.style.removeProperty('--flowing-speed-override');
    root.style.removeProperty('--perspective-override');
    root.style.removeProperty('--rotate-x-override');
    root.style.removeProperty('--rotate-y-override');
    root.style.removeProperty('--rotate-z-override');
    root.style.removeProperty('--animation-duration-override');
    root.style.removeProperty('--animation-easing-override');
    root.style.removeProperty('--hover-scale-override');
    root.style.removeProperty('--hover-rotate-override');
  };

  // Apply local config on change (as overrides)
  React.useEffect(() => {
    applyLocalConfig();
  }, [localConfig]);

  // Clean up overrides when component unmounts
  React.useEffect(() => {
    return () => {
      const root = document.documentElement;
      root.style.removeProperty('--primary-override');
      root.style.removeProperty('--primary-hover-override');
      root.style.removeProperty('--radius-override');
      root.style.removeProperty('--shadow-blur-override');
      root.style.removeProperty('--shadow-spread-override');
      root.style.removeProperty('--shadow-color-override');
      root.style.removeProperty('--flowing-intensity-override');
      root.style.removeProperty('--flowing-speed-override');
      root.style.removeProperty('--perspective-override');
      root.style.removeProperty('--rotate-x-override');
      root.style.removeProperty('--rotate-y-override');
      root.style.removeProperty('--rotate-z-override');
      root.style.removeProperty('--animation-duration-override');
      root.style.removeProperty('--animation-easing-override');
      root.style.removeProperty('--hover-scale-override');
      root.style.removeProperty('--hover-rotate-override');
    };
  }, []);

  const renderComponent = (componentId: string) => {
    switch (componentId) {
      case "button":
        return <ButtonShowcase />;

      case "input":
        return <InputShowcase />;

      case "select":
        return <SelectShowcase />;

      case "card":
        return (
          <div className="space-y-6">
            {/* Configuration Controls */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Component Configuration</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="primary-hue">Primary Hue</Label>
                  <Slider
                    id="primary-hue"
                    min={0}
                    max={360}
                    step={1}
                    value={[localConfig.primaryH]}
                    onValueChange={([value]) => setLocalConfig(prev => ({ ...prev, primaryH: value }))}
                    className="w-full"
                  />
                    <div className="text-xs text-muted-foreground">{localConfig.primaryH}°</div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="primary-sat">Saturation</Label>
                  <Slider
                    id="primary-sat"
                      min={0}
                      max={0.3}
                      step={0.01}
                    value={[localConfig.primaryC]}
                    onValueChange={([value]) => setLocalConfig(prev => ({ ...prev, primaryC: value }))}
                    className="w-full"
                  />
                    <div className="text-xs text-muted-foreground">{localConfig.primaryC?.toFixed(2) || '0.00'}</div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="primary-light">Lightness</Label>
                  <Slider
                    id="primary-light"
                      min={0}
                      max={0.3}
                      step={0.01}
                    value={[localConfig.primaryL]}
                    onValueChange={([value]) => setLocalConfig(prev => ({ ...prev, primaryL: value }))}
                    className="w-full"
                  />
                    <div className="text-xs text-muted-foreground">{localConfig.primaryL?.toFixed(2) || '0.00'}</div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="radius">Border Radius</Label>
                  <Slider
                    id="radius"
                    min={0}
                    max={2}
                    step={0.1}
                    value={[localConfig.radius]}
                    onValueChange={([value]) => setLocalConfig(prev => ({ ...prev, radius: value }))}
                    className="w-full"
                  />
                  <div className="text-xs text-muted-foreground">{localConfig.radius}rem</div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button size="sm" onClick={resetToSystemConfig} variant="outline">
                  Reset to System
                </Button>
                <div className="text-xs text-muted-foreground flex items-center">
                  <Info className="h-3 w-3 mr-1" />
                  Local preview only - doesn't affect system settings
                </div>
              </div>
            </div>

            {/* Component Examples and CSS Code */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left: Component Examples */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Card Variants</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="p-6">
                      <h3 className="font-semibold mb-2">Default Card</h3>
                      <p className="text-sm text-muted-foreground">This is a default card with standard styling.</p>
                    </Card>
                    <Card className="p-6 border-dashed">
                      <h3 className="font-semibold mb-2">Dashed Border</h3>
                      <p className="text-sm text-muted-foreground">This card has a dashed border style.</p>
                    </Card>
                  </div>
                </div>
              </div>

              {/* Right: CSS Code */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Generated CSS</h3>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      navigator.clipboard.writeText(generateCardCSS());
                      toast.success("CSS copied to clipboard!");
                    }}
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy CSS
                  </Button>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <pre className="text-xs text-muted-foreground overflow-x-auto whitespace-pre-wrap font-mono">
                    {generateCardCSS()}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        );

      case "badge":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Badge Variants</h3>
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Badge Sizes</h3>
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="text-xs">Small</Badge>
                <Badge>Default</Badge>
                <Badge className="text-sm">Large</Badge>
              </div>
            </div>
          </div>
        );

      case "switch":
        return <SwitchShowcase />;

      case "checkbox":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Checkbox States</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="checkbox1" />
                  <Label htmlFor="checkbox1">Unchecked</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="checkbox2" defaultChecked />
                  <Label htmlFor="checkbox2">Checked</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="checkbox3" disabled />
                  <Label htmlFor="checkbox3">Disabled</Label>
                </div>
              </div>
            </div>
          </div>
        );

      case "radio":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Radio Group</h3>
              <RadioGroup defaultValue="option1">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option1" id="r1" />
                  <Label htmlFor="r1">Option 1</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option2" id="r2" />
                  <Label htmlFor="r2">Option 2</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option3" id="r3" />
                  <Label htmlFor="r3">Option 3</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        );

      case "slider":
        return <SliderShowcase />;

      case "progress":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Progress Variants</h3>
              <div className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Loading</span>
                    <span>25%</span>
                  </div>
                  <Progress value={25} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Processing</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Complete</span>
                    <span>100%</span>
                  </div>
                  <Progress value={100} />
                </div>
              </div>
            </div>
          </div>
        );

      case "tabs":
        return <TabsShowcase />;

      case "avatar":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Avatar Variants</h3>
              <div className="flex items-center gap-4">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>SM</AvatarFallback>
                </Avatar>
                <Avatar className="h-12 w-12">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <Avatar className="h-16 w-16">
                  <AvatarFallback>XL</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        );

      case "alert":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Alert Variants</h3>
              <div className="space-y-3">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>Information</AlertTitle>
                  <AlertDescription>This is an informational alert.</AlertDescription>
                </Alert>
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>This is an error alert.</AlertDescription>
                </Alert>
              </div>
            </div>
          </div>
        );

      case "dialog":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Dialog</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Dialog Title</DialogTitle>
                    <DialogDescription>
                      This is a dialog description. It provides context for the dialog content.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <p>Dialog content goes here.</p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        );

      case "tooltip":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Tooltip</h3>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Hover me</Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>This is a tooltip</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        );

      case "table":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Data Table</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">John Doe</TableCell>
                    <TableCell><Badge>Active</Badge></TableCell>
                    <TableCell>Admin</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">Edit</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Jane Smith</TableCell>
                    <TableCell><Badge variant="secondary">Pending</Badge></TableCell>
                    <TableCell>User</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">Edit</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        );

      case "accordion":
        return <AccordionShowcase />;

      case "breadcrumb":
        return <BreadcrumbShowcase />;

      case "dropdown":
        return <DropdownShowcase />;

      case "toggle":
        return <ToggleShowcase />;

      case "skeleton":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Skeleton Loading</h3>
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-4 w-[160px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "number-field":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">NumberField Component</h3>
              <div className="space-y-4 max-w-md">
                <NumberField>
                  <FieldLabel>Quantity</FieldLabel>
                  <NumberFieldGroup>
                    <NumberFieldDecrement />
                    <NumberFieldInput placeholder="0" />
                    <NumberFieldIncrement />
                  </NumberFieldGroup>
                  <FieldDescription>Enter the quantity you want to order</FieldDescription>
                </NumberField>

                <NumberField>
                  <FieldLabel>Price</FieldLabel>
                  <NumberFieldGroup>
                    <NumberFieldDecrement />
                    <NumberFieldInput placeholder="0.00" step="0.01" />
                    <NumberFieldIncrement />
                  </NumberFieldGroup>
                </NumberField>
              </div>
            </div>
          </div>
        );

      case "field":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Field Component</h3>
              <div className="space-y-4 max-w-md">
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <FieldControl>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </FieldControl>
                  <FieldDescription>We'll never share your email with anyone else</FieldDescription>
                </Field>

                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <FieldControl>
                    <Input id="password" type="password" placeholder="Enter your password" />
                  </FieldControl>
                  <FieldError>Password must be at least 8 characters long</FieldError>
                </Field>

                <Field>
                  <FieldLabel htmlFor="bio">Bio</FieldLabel>
                  <FieldControl>
                    <Textarea id="bio" placeholder="Tell us about yourself" />
                  </FieldControl>
                  <FieldDescription>Optional: A brief description of yourself</FieldDescription>
                </Field>
              </div>
            </div>
          </div>
        );

      case "fieldset":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Fieldset Component</h3>
              <div className="space-y-4 max-w-md">
                <Fieldset>
                  <FieldsetLegend>Personal Information</FieldsetLegend>
                  <Field>
                    <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                    <FieldControl>
                      <Input id="first-name" placeholder="Enter your first name" />
                    </FieldControl>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
                    <FieldControl>
                      <Input id="last-name" placeholder="Enter your last name" />
                    </FieldControl>
                  </Field>
                </Fieldset>

                <Fieldset>
                  <FieldsetLegend>Contact Details</FieldsetLegend>
                  <Field>
                    <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                    <FieldControl>
                      <Input id="phone" type="tel" placeholder="Enter your phone number" />
                    </FieldControl>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="address">Address</FieldLabel>
                    <FieldControl>
                      <Textarea id="address" placeholder="Enter your address" />
                    </FieldControl>
                  </Field>
                </Fieldset>
              </div>
            </div>
          </div>
        );

      case "group":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Group Component</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Connected Inputs</h4>
                  <Group>
                    <GroupItem>
                      <Input placeholder="First name" />
                    </GroupItem>
                    <GroupItem>
                      <Input placeholder="Last name" />
                    </GroupItem>
                  </Group>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Connected Buttons</h4>
                  <Group>
                    <GroupItem>
                      <Button variant="outline">Previous</Button>
                    </GroupItem>
                    <GroupItem>
                      <Button>Next</Button>
                    </GroupItem>
                  </Group>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">With Separators</h4>
                  <Group>
                    <GroupItem>
                      <Button variant="outline">Save</Button>
                    </GroupItem>
                    <GroupSeparator />
                    <GroupItem>
                      <Button variant="outline">Cancel</Button>
                    </GroupItem>
                    <GroupItem>
                      <Button>Submit</Button>
                    </GroupItem>
                  </Group>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-8">
            <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Component Preview</h3>
            <p className="text-muted-foreground">Select a component to see its variants and configurations.</p>
          </div>
        );
    }
  };

  const selectedCategoryData = componentCategories.find(cat => cat.id === selectedCategory);
  const selectedComponentData = selectedCategoryData?.components.find(comp => comp.id === selectedComponent);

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

      {/* Advanced Config Panel */}
      <FloatingConfigPanel isOpen={isPanelOpen} onToggle={setIsPanelOpen} />

      <div className="flex h-[calc(100vh-3rem)]">
        {/* Sidebar */}
        <div className="w-64 border-r border-border bg-sidebar">
          <div className="p-3">
            <h2 className="text-sm font-semibold mb-3 text-foreground">Components</h2>
            <div className="relative mb-3">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500 dark:text-gray-400 pointer-events-none z-10" />
              <Input
                placeholder="Search components..."
                className="pl-8 h-8 text-xs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <ScrollArea className="h-[calc(100vh-7rem)] px-3">
            <div className="space-y-1">
              <Accordion type="single" collapsible className="w-full">
              {componentCategories.map((category) => {
                // Filter components based on search query
                const filteredComponents = category.components.filter((component) =>
                  component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  component.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  component.id.toLowerCase().includes(searchQuery.toLowerCase())
                );

                // Check if category matches search
                const categoryMatches = category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  filteredComponents.length > 0;

                // Don't render if search is active and nothing matches
                if (searchQuery && !categoryMatches) {
                  return null;
                }

                return (
                  <AccordionItem key={category.id} value={category.id} className="border-none">
                    <AccordionTrigger
                      value={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setSelectedComponent(filteredComponents[0]?.id || "");
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-md text-left transition-colors ${
                      selectedCategory === category.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-accent/50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <category.icon className="h-3 w-3" />
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                    </AccordionTrigger>

                    <AccordionContent value={category.id}>
                    <div className="ml-4 mt-1 space-y-0.5">
                      {filteredComponents.map((component) => (
                        <Button
                          key={component.id}
                          onClick={() => setSelectedComponent(component.id)}
                          variant="ghost"
                          active={selectedComponent === component.id}
                          activeVariant="muted"
                          className="w-full text-left p-1.5 rounded text-xs h-auto"
                        >
                          <div className="w-full">
                          <div className="font-medium">{component.name}</div>
                          <div className="text-xs opacity-60 leading-tight">{component.description}</div>
                          </div>
                        </Button>
                      ))}
                    </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
              </Accordion>
            </div>
          </ScrollArea>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-6">
              <Breadcrumb className="mb-4">
                <BreadcrumbList className="rounded-md border border-border bg-background px-3 py-2 shadow-sm">
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">
                      <HomeIcon size={16} aria-hidden="true" />
                      <span className="sr-only">Home</span>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Components</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{selectedComponentData?.name}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <h1 className="text-3xl font-bold">{selectedComponentData?.name}</h1>
              <p className="text-muted-foreground mt-2">{selectedComponentData?.description}</p>
            </div>

            <div className="space-y-6">
              {renderComponent(selectedComponent)}
          </div>
        </div>
      </div>
      </div>

      {/* Code Dialog from Library */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto">
          {currentCodeModal && (
            <>
              <DialogHeader>
                <DialogTitle>{currentCodeModal.title}</DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <div className="rounded-lg border border-border overflow-hidden">
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-6 right-6 z-10"
                    onClick={() => {
                      navigator.clipboard.writeText(currentCodeModal.code);
                      toast.success("Code copied to clipboard!");
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <ScrollArea className="h-[60vh]">
                    <pre className="bg-muted p-4 text-sm">
                      <code>{currentCodeModal.code}</code>
                    </pre>
                  </ScrollArea>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Components;
