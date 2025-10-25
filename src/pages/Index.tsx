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
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Toggle } from "@/components/ui/toggle";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Play, Pause, Heart, Star, Sparkles, Zap, Rocket, Bell, Settings, User, Mail, Lock, Search, Download, Upload, AlertCircle, CheckCircle2, Info, XCircle, Loader2, ChevronRight, Menu, Home, Calendar, Trash2, Edit, Bold, Italic } from "lucide-react";

const Index = () => {
  const [sliderValue, setSliderValue] = useState([50]);

  return (
    <div className="min-h-screen">
      {/* Top Navigation Bar - Compact */}
      <header className="sticky top-0 z-40 w-full border-b bg-card/95 backdrop-blur-sm">
        <div className="container flex h-12 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <h1 className="text-base font-bold">UI Playground</h1>
            <nav className="hidden md:flex items-center gap-4 text-xs">
              <a href="#components" className="text-muted-foreground hover:text-foreground transition-colors">Components</a>
              <a href="#blocks" className="text-muted-foreground hover:text-foreground transition-colors">Blocks</a>
              <a href="#themes" className="text-muted-foreground hover:text-foreground transition-colors">Themes</a>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section - Compact */}
      <section className="border-b">
        <div className="container px-4 py-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground mb-3 px-2.5 py-1 rounded-full border border-border/50 bg-card/50">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            New Components: Field, Input Group, Item and more →
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            The Foundation for your Design System
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto mb-6">
            A set of beautifully designed components that you can customize, extend, and build on.
          </p>
          <div className="flex gap-3 justify-center">
            <Button size="sm">Get Started</Button>
            <Button size="sm" variant="outline">View Components</Button>
          </div>
        </div>
      </section>

      {/* Main Content - Compact Grid Layout */}
      <div className="container px-4 py-8 max-w-[1600px] mx-auto space-y-8">
        
        {/* Color Palette - Compact */}
        <ComponentSection title="🎨 Colors">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[
              { name: 'Primary', color: 'oklch(var(--brand))' },
              { name: 'Accent', color: 'oklch(var(--accent))' },
              { name: 'Secondary', color: 'oklch(var(--secondary))' },
              { name: 'Success', color: 'oklch(var(--success))' },
              { name: 'Warning', color: 'oklch(var(--warning))' },
              { name: 'Destructive', color: 'oklch(var(--destructive))' },
            ].map((c) => (
              <div key={c.name} className="flex items-center gap-1.5 p-2 rounded border bg-card/50 hover:bg-card transition-colors">
                <div className="w-6 h-6 rounded border flex-shrink-0" style={{ backgroundColor: c.color }} />
                <span className="text-xs font-medium truncate">{c.name}</span>
              </div>
            ))}
          </div>
        </ComponentSection>

        {/* Buttons & Inputs - Compact 4-Column Grid */}
        <ComponentSection title="🔘 Buttons & Inputs">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <ComponentDemo label="Buttons">
              <div className="flex flex-wrap gap-1.5">
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="secondary">Secondary</Button>
                <Button size="sm" variant="outline">Outline</Button>
                <Button size="sm" variant="ghost">Ghost</Button>
              </div>
            </ComponentDemo>

            <ComponentDemo label="Icon Buttons">
              <div className="flex flex-wrap gap-1.5">
                <Button size="sm" variant="outline">
                  <Play className="h-3 w-3 mr-1" />
                  Play
                </Button>
                <Button size="icon" className="h-8 w-8">
                  <Heart className="h-3 w-3" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Settings className="h-3 w-3" />
                </Button>
              </div>
            </ComponentDemo>

            <ComponentDemo label="Toggle & Switch">
              <div className="flex items-center gap-2">
                <Switch id="sw1" className="scale-75" />
                <Toggle size="sm" className="h-7 px-2">
                  <Bold className="h-3 w-3" />
                </Toggle>
                <Toggle size="sm" className="h-7 px-2">
                  <Italic className="h-3 w-3" />
                </Toggle>
              </div>
            </ComponentDemo>

            <ComponentDemo label="Checkbox & Radio">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <Checkbox id="c1" className="h-3 w-3" />
                  <Label htmlFor="c1" className="text-xs">Accept terms</Label>
                </div>
                <RadioGroup defaultValue="opt1" className="flex gap-2">
                  <div className="flex items-center gap-1">
                    <RadioGroupItem value="opt1" id="opt1" className="h-3 w-3" />
                    <Label htmlFor="opt1" className="text-xs">A</Label>
                  </div>
                  <div className="flex items-center gap-1">
                    <RadioGroupItem value="opt2" id="opt2" className="h-3 w-3" />
                    <Label htmlFor="opt2" className="text-xs">B</Label>
                  </div>
                </RadioGroup>
              </div>
            </ComponentDemo>

            <ComponentDemo label="Input">
              <Input placeholder="Email" className="h-7 text-xs" />
            </ComponentDemo>

            <ComponentDemo label="Password">
              <Input type="password" placeholder="Password" className="h-7 text-xs" />
            </ComponentDemo>

            <ComponentDemo label="Select">
              <Select>
                <SelectTrigger className="h-7 text-xs">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </ComponentDemo>

            <ComponentDemo label="Textarea">
              <Textarea placeholder="Comments..." rows={2} className="text-xs resize-none" />
            </ComponentDemo>

            <ComponentDemo label="Slider">
              <div className="space-y-1">
                <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
                <span className="text-xs text-muted-foreground">{sliderValue[0]}%</span>
              </div>
            </ComponentDemo>

            <ComponentDemo label="Progress">
              <div className="space-y-1">
                <Progress value={66} />
                <span className="text-xs text-muted-foreground">66%</span>
              </div>
            </ComponentDemo>

            <ComponentDemo label="Badge">
              <div className="flex flex-wrap gap-1">
                <Badge className="text-xs">Default</Badge>
                <Badge variant="secondary" className="text-xs">Info</Badge>
                <Badge variant="outline" className="text-xs">Outline</Badge>
              </div>
            </ComponentDemo>

            <ComponentDemo label="Avatar">
              <div className="flex gap-1.5">
                <Avatar className="h-7 w-7">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback className="text-xs">CN</AvatarFallback>
                </Avatar>
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="text-xs">JD</AvatarFallback>
                </Avatar>
              </div>
            </ComponentDemo>
          </div>
        </ComponentSection>

        {/* Layout & Containers - Compact 5-Column Grid */}
        <ComponentSection title="🧱 Layout">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
            <Card className="p-2">
              <h4 className="font-semibold text-xs mb-0.5">Card</h4>
              <p className="text-xs text-muted-foreground">Content</p>
            </Card>

            <ComponentDemo label="Tabs">
              <Tabs defaultValue="t1" className="w-full">
                <TabsList className="h-7">
                  <TabsTrigger value="t1" className="text-xs px-2">Tab 1</TabsTrigger>
                  <TabsTrigger value="t2" className="text-xs px-2">Tab 2</TabsTrigger>
                </TabsList>
                <TabsContent value="t1" className="text-xs py-1 mt-1">Content 1</TabsContent>
              </Tabs>
            </ComponentDemo>

            <ComponentDemo label="Accordion">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-0">
                  <AccordionTrigger className="text-xs py-1.5">Section</AccordionTrigger>
                  <AccordionContent className="text-xs pb-1">Content here</AccordionContent>
                </AccordionItem>
              </Accordion>
            </ComponentDemo>

            <ComponentDemo label="Separator">
              <div className="space-y-1">
                <p className="text-xs">Above</p>
                <Separator />
                <p className="text-xs">Below</p>
              </div>
            </ComponentDemo>

            <ComponentDemo label="Scroll Area">
              <ScrollArea className="h-[60px] w-full rounded border p-1.5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="text-xs py-0.5">Item {i + 1}</div>
                ))}
              </ScrollArea>
            </ComponentDemo>
          </div>
        </ComponentSection>

        {/* Data Display - Compact Grid */}
        <ComponentSection title="📊 Data Display">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <ComponentDemo label="Tooltip">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" className="text-xs">Hover</Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">Info here</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </ComponentDemo>

            <ComponentDemo label="Dropdown">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs">Open</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel className="text-xs">Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-xs">Profile</DropdownMenuItem>
                  <DropdownMenuItem className="text-xs">Settings</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </ComponentDemo>

            <ComponentDemo label="Popover">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs">Open</Button>
                </PopoverTrigger>
                <PopoverContent className="w-48">
                  <p className="text-xs">Popover content</p>
                </PopoverContent>
              </Popover>
            </ComponentDemo>

            <ComponentDemo label="Skeleton">
              <div className="space-y-1.5">
                <Skeleton className="h-2 w-full" />
                <Skeleton className="h-2 w-3/4" />
                <Skeleton className="h-2 w-1/2" />
              </div>
            </ComponentDemo>
          </div>

          <ComponentDemo label="Table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs py-1.5">Name</TableHead>
                  <TableHead className="text-xs py-1.5">Status</TableHead>
                  <TableHead className="text-xs py-1.5">Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="text-xs py-1.5">John Doe</TableCell>
                  <TableCell className="py-1.5"><Badge className="text-xs">Active</Badge></TableCell>
                  <TableCell className="text-xs py-1.5">Admin</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="text-xs py-1.5">Jane Smith</TableCell>
                  <TableCell className="py-1.5"><Badge variant="secondary" className="text-xs">Pending</Badge></TableCell>
                  <TableCell className="text-xs py-1.5">User</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ComponentDemo>
        </ComponentSection>

        {/* Feedback - Compact Grid */}
        <ComponentSection title="⚙️ Feedback">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <ComponentDemo label="Alert">
              <Alert className="py-2">
                <AlertTitle className="text-xs mb-0.5">Note</AlertTitle>
                <AlertDescription className="text-xs">Info message here</AlertDescription>
              </Alert>
            </ComponentDemo>

            <ComponentDemo label="Alert Error">
              <Alert variant="destructive" className="py-2">
                <AlertTitle className="text-xs mb-0.5">Error</AlertTitle>
                <AlertDescription className="text-xs">Something wrong</AlertDescription>
              </Alert>
            </ComponentDemo>

            <ComponentDemo label="Toast">
              <Button
                size="sm"
                className="text-xs"
                onClick={() => {
                  toast("Notification", {
                    description: "Toast message here",
                  });
                }}
              >
                Show Toast
              </Button>
            </ComponentDemo>

            <ComponentDemo label="Dialog">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs">Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="text-sm">Dialog Title</DialogTitle>
                    <DialogDescription className="text-xs">Dialog content here.</DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </ComponentDemo>

            <ComponentDemo label="Alert Dialog">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs">Confirm</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-sm">Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription className="text-xs">
                      This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="text-xs">Cancel</AlertDialogCancel>
                    <AlertDialogAction className="text-xs">Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </ComponentDemo>
          </div>
        </ComponentSection>

        {/* Typography - Compact */}
        <ComponentSection title="💬 Typography">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1.5 p-2 border rounded-lg bg-card/50">
              <h1 className="text-xl font-bold">Heading 1</h1>
              <h2 className="text-lg font-bold">Heading 2</h2>
              <h3 className="text-base font-semibold">Heading 3</h3>
              <p className="text-sm">Body text paragraph.</p>
              <p className="text-xs text-muted-foreground">Muted secondary text.</p>
            </div>
            <div className="space-y-1.5 p-2 border rounded-lg bg-card/50">
              <blockquote className="border-l-2 border-primary pl-2 italic text-xs">
                "Blockquote example text"
              </blockquote>
              <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">inline code</code>
              <a href="#" className="text-xs text-primary hover:underline block">Link example</a>
            </div>
          </div>
        </ComponentSection>

        {/* Icons - Compact Grid */}
        <ComponentSection title="🧠 Icons">
          <div className="grid grid-cols-8 md:grid-cols-12 lg:grid-cols-16 gap-1.5">
            {[Home, Settings, User, Mail, Calendar, Bell, Search, Heart, Star, Zap, Lock, Trash2, Edit, ChevronRight, Download, Upload].map((Icon, i) => (
              <div key={i} className="flex items-center justify-center p-2 rounded border bg-card/50 hover:bg-accent/10 transition-colors">
                <Icon className="w-3.5 h-3.5" />
              </div>
            ))}
          </div>
        </ComponentSection>
      </div>

      {/* Design Config Panel - Right Drawer */}
      <DesignConfigPanel />
    </div>
  );
};

export default Index;
