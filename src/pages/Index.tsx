import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { DesignConfigPanel } from "@/components/DesignConfigPanel";
import { ComponentSection } from "@/components/ComponentSection";
import { ComponentDemo } from "@/components/ComponentDemo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  Play,
  Pause,
  Heart,
  Star,
  Sparkles,
  Zap,
  Rocket,
  Bell,
  Settings,
  User,
  Mail,
  Lock,
  Search,
  Download,
  Upload,
  AlertCircle,
  CheckCircle2,
  Info,
  XCircle,
  Loader2,
  ChevronRight,
  Menu,
} from "lucide-react";

const Index = () => {
  const [switchValue, setSwitchValue] = useState(false);
  const [sliderValue, setSliderValue] = useState([50]);
  const [progress, setProgress] = useState(33);

  return (
    <div className="min-h-screen">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b bg-card/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold">UI Playground</h1>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#components" className="text-muted-foreground hover:text-foreground transition-colors">
                Components
              </a>
              <a href="#blocks" className="text-muted-foreground hover:text-foreground transition-colors">
                Blocks
              </a>
              <a href="#themes" className="text-muted-foreground hover:text-foreground transition-colors">
                Themes
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-background to-muted/20">
        <div className="container px-6 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs">
              <Sparkles className="w-3 h-3 text-primary" />
              <span>New: Dynamic Design System Configuration</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              The Foundation for your Design System
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A set of beautifully designed components that you can customize, extend, and build on. 
              Start here then make it your own. Open Source. Open Code.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <Button size="lg">Get Started</Button>
              <Button size="lg" variant="outline">View Components</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12 max-w-7xl">

        {/* Color Palette Section */}
        <ComponentSection 
          id="colors" 
          title="🎨 Color Palette & Theme Tokens"
          description="Brand colors, semantic colors, and theme variables"
        >
          <ComponentDemo title="Brand Colors" description="Primary brand identity colors">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="space-y-2">
                <div className="h-20 rounded-lg gradient-primary shadow-lg"></div>
                <p className="text-sm font-medium">Primary Gradient</p>
                <code className="text-xs text-muted-foreground">--gradient-primary</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-primary shadow-lg"></div>
                <p className="text-sm font-medium">Primary</p>
                <code className="text-xs text-muted-foreground">--primary</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-secondary shadow-lg"></div>
                <p className="text-sm font-medium">Secondary</p>
                <code className="text-xs text-muted-foreground">--secondary</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg gradient-accent shadow-lg"></div>
                <p className="text-sm font-medium">Accent Gradient</p>
                <code className="text-xs text-muted-foreground">--gradient-accent</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-accent shadow-lg"></div>
                <p className="text-sm font-medium">Accent</p>
                <code className="text-xs text-muted-foreground">--accent</code>
              </div>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Semantic Colors" description="Status and feedback colors">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-success shadow-lg"></div>
                <p className="text-sm font-medium">Success</p>
                <code className="text-xs text-muted-foreground">--success</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-warning shadow-lg"></div>
                <p className="text-sm font-medium">Warning</p>
                <code className="text-xs text-muted-foreground">--warning</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-destructive shadow-lg"></div>
                <p className="text-sm font-medium">Destructive</p>
                <code className="text-xs text-muted-foreground">--destructive</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-info shadow-lg"></div>
                <p className="text-sm font-medium">Info</p>
                <code className="text-xs text-muted-foreground">--info</code>
              </div>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Neutral Colors" description="Base colors for backgrounds and text">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-background border shadow-lg"></div>
                <p className="text-sm font-medium">Background</p>
                <code className="text-xs text-muted-foreground">--background</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-card border shadow-lg"></div>
                <p className="text-sm font-medium">Card</p>
                <code className="text-xs text-muted-foreground">--card</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg glass-effect shadow-lg"></div>
                <p className="text-sm font-medium">Glass</p>
                <code className="text-xs text-muted-foreground">--glass</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-muted shadow-lg"></div>
                <p className="text-sm font-medium">Muted</p>
                <code className="text-xs text-muted-foreground">--muted</code>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg border-4 border-border shadow-lg"></div>
                <p className="text-sm font-medium">Border</p>
                <code className="text-xs text-muted-foreground">--border</code>
              </div>
            </div>
          </ComponentDemo>
        </ComponentSection>

        {/* Buttons Section */}
        <ComponentSection 
          id="buttons" 
          title="🔘 Buttons & Inputs"
          description="Interactive form elements and buttons"
        >
          <ComponentDemo title="Button Variants" description="Different button styles for various contexts">
            <div className="flex flex-wrap gap-3">
              <Button>Primary Button</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Button Sizes" description="Different button sizes">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Icon Buttons" description="Buttons with icons">
            <div className="flex flex-wrap gap-3">
              <Button>
                <Play className="mr-2 h-4 w-4" />
                Play
              </Button>
              <Button variant="secondary">
                <Heart className="mr-2 h-4 w-4" />
                Like
              </Button>
              <Button variant="outline">
                <Star className="mr-2 h-4 w-4" />
                Favorite
              </Button>
              <Button size="icon" variant="ghost">
                <Settings className="h-4 w-4" />
              </Button>
              <Button size="icon">
                <Bell className="h-4 w-4" />
              </Button>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Loading State" description="Buttons with loading indicators">
            <div className="flex flex-wrap gap-3">
              <Button disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Loading
              </Button>
              <Button variant="secondary" disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </Button>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Text Input" description="Various input field types">
            <div className="grid gap-4 max-w-md">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="you@example.com" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" placeholder="••••••••" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="search">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="search" type="search" placeholder="Search..." className="pl-10" />
                </div>
              </div>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Textarea" description="Multi-line text input">
            <div className="max-w-md space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Type your message here..." rows={4} />
            </div>
          </ComponentDemo>

          <ComponentDemo title="Select Dropdown" description="Dropdown selection">
            <div className="max-w-md space-y-2">
              <Label>Select Framework</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a framework" />
                </SelectTrigger>
                <SelectContent className="z-50">
                  <SelectItem value="react">React</SelectItem>
                  <SelectItem value="vue">Vue</SelectItem>
                  <SelectItem value="angular">Angular</SelectItem>
                  <SelectItem value="svelte">Svelte</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Switch" description="Toggle switch">
            <div className="flex items-center space-x-3">
              <Switch id="airplane-mode" checked={switchValue} onCheckedChange={setSwitchValue} />
              <Label htmlFor="airplane-mode">Airplane Mode</Label>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Checkbox" description="Checkbox selections">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox id="terms" />
                <Label htmlFor="terms">Accept terms and conditions</Label>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox id="marketing" />
                <Label htmlFor="marketing">Receive marketing emails</Label>
              </div>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Radio Group" description="Radio button selection">
            <RadioGroup defaultValue="comfortable">
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="default" id="r1" />
                <Label htmlFor="r1">Default</Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="comfortable" id="r2" />
                <Label htmlFor="r2">Comfortable</Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="compact" id="r3" />
                <Label htmlFor="r3">Compact</Label>
              </div>
            </RadioGroup>
          </ComponentDemo>

          <ComponentDemo title="Slider" description="Value slider">
            <div className="max-w-md space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Volume: {sliderValue[0]}%</Label>
                </div>
                <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
              </div>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Progress Bar" description="Progress indicator">
            <div className="max-w-md space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span className="text-muted-foreground">{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => setProgress(Math.max(0, progress - 10))}>-10%</Button>
                <Button size="sm" onClick={() => setProgress(Math.min(100, progress + 10))}>+10%</Button>
              </div>
            </div>
          </ComponentDemo>
        </ComponentSection>

        {/* Layout & Containers */}
        <ComponentSection 
          id="layout" 
          title="🧱 Layout & Containers"
          description="Structural components and containers"
        >
          <ComponentDemo title="Cards" description="Content containers">
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                  <CardDescription>Card description goes here</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    This is the card content area where you can place any content.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Action</Button>
                </CardFooter>
              </Card>

              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Rocket className="h-5 w-5" />
                    Glass Card
                  </CardTitle>
                  <CardDescription>With glass-morphic effect</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Glass-morphic design with backdrop blur and transparency.
                  </p>
                </CardContent>
              </Card>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Tabs" description="Tabbed content sections">
            <Tabs defaultValue="account" className="max-w-md">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="account" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Make changes to your account here.
                </p>
                <Input placeholder="Name" />
                <Input placeholder="Email" />
              </TabsContent>
              <TabsContent value="password" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Change your password here.
                </p>
                <Input type="password" placeholder="Current password" />
                <Input type="password" placeholder="New password" />
              </TabsContent>
              <TabsContent value="settings" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Adjust your settings here.
                </p>
                <div className="flex items-center justify-between">
                  <Label>Notifications</Label>
                  <Switch />
                </div>
              </TabsContent>
            </Tabs>
          </ComponentDemo>

          <ComponentDemo title="Accordion" description="Collapsible content sections">
            <Accordion type="single" collapsible className="max-w-md">
              <AccordionItem value="item-1">
                <AccordionTrigger>What is this component library?</AccordionTrigger>
                <AccordionContent>
                  A comprehensive collection of reusable UI components built with React, TypeScript, and Tailwind CSS.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How do I use these components?</AccordionTrigger>
                <AccordionContent>
                  Simply import the components you need and use them in your React application. All components are fully typed and documented.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Can I customize the styling?</AccordionTrigger>
                <AccordionContent>
                  Yes! All components use CSS variables and Tailwind classes, making them easy to customize to match your brand.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ComponentDemo>

          <ComponentDemo title="Separator" description="Visual dividers">
            <div className="space-y-4">
              <div>
                <p className="text-sm">Content above</p>
                <Separator className="my-4" />
                <p className="text-sm">Content below</p>
              </div>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Dialog / Modal" description="Modal dialog windows">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Open Dialog</Button>
              </DialogTrigger>
              <DialogContent className="glass-effect">
                <DialogHeader>
                  <DialogTitle>Are you absolutely sure?</DialogTitle>
                  <DialogDescription>
                    This action cannot be undone. This will permanently delete your account
                    and remove your data from our servers.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button variant="destructive">Delete Account</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </ComponentDemo>

          <ComponentDemo title="Dropdown Menu" description="Contextual menu">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Open Menu
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-effect z-50">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ComponentDemo>

          <ComponentDemo title="Tooltip" description="Hover tooltips">
            <TooltipProvider>
              <div className="flex gap-4">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Hover me</Button>
                  </TooltipTrigger>
                  <TooltipContent className="glass-effect">
                    <p>This is a tooltip</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button size="icon" variant="outline">
                      <Info className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="glass-effect">
                    <p>More information</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>
          </ComponentDemo>
        </ComponentSection>

        {/* Data Display */}
        <ComponentSection 
          id="data" 
          title="📊 Data Display"
          description="Components for displaying data and content"
        >
          <ComponentDemo title="Badges" description="Status indicators and labels">
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge className="bg-success text-success-foreground">Success</Badge>
              <Badge className="bg-warning text-warning-foreground">Warning</Badge>
              <Badge className="bg-info text-info-foreground">Info</Badge>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Avatars" description="User profile pictures">
            <div className="flex gap-4 items-center">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback className="bg-primary text-primary-foreground">AB</AvatarFallback>
              </Avatar>
              <div className="flex -space-x-2">
                <Avatar className="border-2 border-background">
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <Avatar className="border-2 border-background">
                  <AvatarFallback>B</AvatarFallback>
                </Avatar>
                <Avatar className="border-2 border-background">
                  <AvatarFallback>C</AvatarFallback>
                </Avatar>
                <Avatar className="border-2 border-background">
                  <AvatarFallback>+5</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Table" description="Data tables">
            <div className="rounded-lg border">
              <Table>
                <TableCaption>A list of recent transactions</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <Badge className="bg-success text-success-foreground">Success</Badge>
                    </TableCell>
                    <TableCell>user@example.com</TableCell>
                    <TableCell>$250.00</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">View</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Badge className="bg-warning text-warning-foreground">Pending</Badge>
                    </TableCell>
                    <TableCell>admin@example.com</TableCell>
                    <TableCell>$150.00</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">View</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Badge variant="destructive">Failed</Badge>
                    </TableCell>
                    <TableCell>test@example.com</TableCell>
                    <TableCell>$350.00</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="ghost">View</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Statistic Cards" description="KPI metric displays">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <Zap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$45,231.89</div>
                  <p className="text-xs text-success">+20.1% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                  <User className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+2,350</div>
                  <p className="text-xs text-success">+18.1% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Sales</CardTitle>
                  <Rocket className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+12,234</div>
                  <p className="text-xs text-success">+19% from last month</p>
                </CardContent>
              </Card>
            </div>
          </ComponentDemo>
        </ComponentSection>

        {/* Feedback */}
        <ComponentSection 
          id="feedback" 
          title="⚙️ Feedback"
          description="User feedback and status indicators"
        >
          <ComponentDemo title="Alerts" description="Status messages and notifications">
            <div className="space-y-4 max-w-2xl">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Information</AlertTitle>
                <AlertDescription>
                  This is an informational alert with default styling.
                </AlertDescription>
              </Alert>
              <Alert className="border-success text-success">
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle>Success</AlertTitle>
                <AlertDescription>
                  Your changes have been saved successfully.
                </AlertDescription>
              </Alert>
              <Alert className="border-warning text-warning">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>
                  Please review your settings before continuing.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  There was an error processing your request.
                </AlertDescription>
              </Alert>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Toast Notifications" description="Temporary notification messages">
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => toast("Event has been created")}>
                Default Toast
              </Button>
              <Button onClick={() => toast.success("Changes saved successfully!")}>
                Success Toast
              </Button>
              <Button onClick={() => toast.error("Something went wrong!")}>
                Error Toast
              </Button>
              <Button onClick={() => toast.info("New updates available")}>
                Info Toast
              </Button>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Loading States" description="Loading indicators">
            <div className="flex flex-wrap gap-6 items-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <div className="space-y-2">
                <div className="h-4 w-40 bg-muted rounded animate-pulse"></div>
                <div className="h-4 w-32 bg-muted rounded animate-pulse"></div>
                <div className="h-4 w-36 bg-muted rounded animate-pulse"></div>
              </div>
            </div>
          </ComponentDemo>
        </ComponentSection>

        {/* Typography */}
        <ComponentSection 
          id="typography" 
          title="💬 Typography"
          description="Text styles and formatting"
        >
          <ComponentDemo title="Headings" description="Heading hierarchy">
            <div className="space-y-4">
              <h1>Heading 1</h1>
              <h2>Heading 2</h2>
              <h3>Heading 3</h3>
              <h4>Heading 4</h4>
              <h5>Heading 5</h5>
              <h6>Heading 6</h6>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Body Text" description="Paragraph and body text">
            <div className="space-y-4 max-w-2xl">
              <p className="text-base">
                This is a regular paragraph with normal text. It demonstrates the default body text styling used throughout the application.
              </p>
              <p className="text-sm text-muted-foreground">
                This is muted text, often used for secondary information or descriptions.
              </p>
              <p className="text-xs text-muted-foreground">
                Small text for captions or fine print.
              </p>
              <blockquote className="border-l-4 border-primary pl-4 italic">
                "This is a blockquote. It's used for quotations or highlighted text."
              </blockquote>
              <code className="px-2 py-1 bg-muted rounded text-sm font-mono">
                inline-code-example
              </code>
            </div>
          </ComponentDemo>

          <ComponentDemo title="Links" description="Text links">
            <div className="space-y-2">
              <p>
                <a href="#" className="text-primary hover:underline">This is a text link</a>
              </p>
              <Button variant="link" className="p-0 h-auto">Button styled as link</Button>
            </div>
          </ComponentDemo>
        </ComponentSection>

        {/* Icon Showcase */}
        <ComponentSection 
          id="icons" 
          title="✨ Icons"
          description="Lucide icon examples"
        >
          <ComponentDemo title="Common Icons" description="Frequently used icons">
            <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
              {[
                { icon: Play, label: "Play" },
                { icon: Pause, label: "Pause" },
                { icon: Heart, label: "Heart" },
                { icon: Star, label: "Star" },
                { icon: Bell, label: "Bell" },
                { icon: Settings, label: "Settings" },
                { icon: User, label: "User" },
                { icon: Mail, label: "Mail" },
                { icon: Lock, label: "Lock" },
                { icon: Search, label: "Search" },
                { icon: Download, label: "Download" },
                { icon: Upload, label: "Upload" },
                { icon: Zap, label: "Zap" },
                { icon: Rocket, label: "Rocket" },
                { icon: Sparkles, label: "Sparkles" },
                { icon: Menu, label: "Menu" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </ComponentDemo>
        </ComponentSection>
      </div>

      {/* Config Drawer */}
      <DesignConfigPanel />
    </div>
  );
};

export default Index;
