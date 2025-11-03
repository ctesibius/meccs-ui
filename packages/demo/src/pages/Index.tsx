import { useState, useEffect, useMemo, useRef, type ComponentProps } from "react";
import { FloatingConfigPanel } from "../components/FloatingConfigPanel";
import { BrandingConfigPanel } from "../components/BrandingConfigPanel";
import { ThemeComparisonDemo } from "../components/ThemeComparisonDemo";
import { CombinedThemeToggle } from "../components/CombinedThemeToggle";
import { Button } from "@ctesibius/meccs-ui";
import { Settings, Package, Palette } from "lucide-react";
import { useDesignSystem } from "@ctesibius/meccs-ui";
import { ComponentSection } from "../components/ComponentSection";
import { ComponentDemo } from "../components/ComponentDemo";
import { Input } from "@ctesibius/meccs-ui";
import { Textarea } from "@ctesibius/meccs-ui";
import { Label } from "@ctesibius/meccs-ui";
import { Switch } from "@ctesibius/meccs-ui";
import { Checkbox } from "@ctesibius/meccs-ui";
import { RadioGroup, RadioGroupItem } from "@ctesibius/meccs-ui";
import { Slider } from "@ctesibius/meccs-ui";
import { Progress } from "@ctesibius/meccs-ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ctesibius/meccs-ui";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@ctesibius/meccs-ui";
import { Badge } from "@ctesibius/meccs-ui";
import { Avatar, AvatarFallback, AvatarImage } from "@ctesibius/meccs-ui";
import { Separator } from "@ctesibius/meccs-ui";
import { Alert, AlertDescription, AlertTitle } from "@ctesibius/meccs-ui";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ctesibius/meccs-ui";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@ctesibius/meccs-ui";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@ctesibius/meccs-ui";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRoot } from "@ctesibius/meccs-ui";
import { BarChart, LineChart, AreaChart, DonutChart, BarList } from "@ctesibius/meccs-ui";
import { toast } from "sonner";
import { Toggle } from "@ctesibius/meccs-ui";
import { ScrollArea } from "@ctesibius/meccs-ui";
import { Skeleton } from "@ctesibius/meccs-ui";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@ctesibius/meccs-ui";
import { Popover, PopoverContent, PopoverTrigger } from "@ctesibius/meccs-ui";
import { Play, Pause, Heart, Star, Sparkles, Zap, Rocket, Bell, User, Mail, Lock, Search, Upload, AlertCircle, CheckCircle2, Info, XCircle, Loader2, ChevronRight, Menu, Home, Calendar, Trash2, Edit, Bold, Italic, ArrowUpDown } from "lucide-react";
import { Layout } from "../components/Layout";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import {
  projectProgressOverTime,
  revenueData,
  projectStatusDistribution,
  topProjectsByProgress,
  allProjects,
  type Project,
} from "../data/mockData";

// IndeterminateCheckbox component for table row selection
const IndeterminateCheckbox = ({
  indeterminate,
  className = "",
  ...rest
}: {
  indeterminate?: boolean;
} & ComponentProps<typeof Checkbox>) => {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (typeof indeterminate === "boolean" && ref.current) {
      ref.current.indeterminate = !rest.checked && indeterminate;
    }
  }, [ref, indeterminate, rest.checked]);

  return <Checkbox ref={ref} className={className} {...rest} />;
};

const Index = () => {
  const [sliderValue, setSliderValue] = useState([50]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isBrandingConfigOpen, setIsBrandingConfigOpen] = useState(false);
  const [configuratorType, setConfiguratorType] = useState<'branding' | 'advanced'>('branding');
  const { tokens } = useDesignSystem();

  // Table state management
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
  const [sorting, setSorting] = useState<SortingState>([]);

  // Memoize the table data to prevent infinite loops when panels open/close
  const tableData = useMemo(() => allProjects.slice(0, 10), []);

  // Table column definitions
  const columns = useMemo<ColumnDef<Project>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <IndeterminateCheckbox
            checked={table.getIsAllRowsSelected()}
            indeterminate={table.getIsSomeRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <IndeterminateCheckbox
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            indeterminate={row.getIsSomeSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
        enableSorting: false,
      },
      {
        accessorKey: "name",
        header: ({ column }) => {
          return (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
              className="h-8 px-2"
            >
              Project
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          );
        },
        cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
        enableSorting: true,
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.getValue("status") as Project["status"];
          const statusConfig: Record<
            Project["status"],
            { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
          > = {
            active: { label: "Active", variant: "default" },
            "in-review": { label: "In Review", variant: "outline" },
            completed: { label: "Completed", variant: "secondary" },
            "on-hold": { label: "On Hold", variant: "outline" },
            archived: { label: "Archived", variant: "secondary" },
          };
          const config = statusConfig[status] || statusConfig.active;
          return <Badge variant={config.variant}>{config.label}</Badge>;
        },
      },
      {
        accessorKey: "teamMembers",
        header: "Team",
        cell: ({ row }) => {
          const members = row.getValue("teamMembers") as string[];
          return (
            <div className="flex -space-x-2">
              {members.slice(0, 3).map((initials, idx) => (
                <Avatar key={idx} className="h-6 w-6 border-2 border-background">
                  <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                </Avatar>
              ))}
              {members.length > 3 && (
                <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-muted text-xs">
                  +{members.length - 3}
                </div>
              )}
            </div>
          );
        },
      },
      {
        accessorKey: "progress",
        header: "Progress",
        cell: ({ row }) => {
          const progress = row.getValue("progress") as number;
          return (
            <div className="flex items-center gap-2">
              <Progress value={progress} className="w-16" />
              <span className="text-sm text-muted-foreground">{progress}%</span>
            </div>
          );
        },
      },
      {
        accessorKey: "lastUpdated",
        header: "Last Updated",
        cell: ({ row }) => (
          <div className="text-sm text-muted-foreground">{row.getValue("lastUpdated")}</div>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        cell: ({ row }) => {
          const project = row.original;
          return (
            <div className="flex items-center justify-end gap-1">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  toast.success(`Editing ${project.name}`);
                }}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  toast.error(`Deleted ${project.name}`);
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          );
        },
      },
    ],
    []
  );

  // Initialize table
  const table = useReactTable({
    data: tableData, // Use memoized data to prevent infinite loops
    columns,
    enableRowSelection: true,
    autoResetPageIndex: false, // Prevent auto-reset on data changes
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      rowSelection,
      sorting,
    },
  });

  // Chart data transformations
  const barListData = topProjectsByProgress.map((item, idx) => ({
    name: item.name,
    value: item.value,
    key: `project-${idx}`,
  }));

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

      {/* Hero Section - Compact */}
      <section className="border-b border-border">
        <div className="container px-4 py-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground mb-3 px-2.5 py-1 rounded-full border border-border bg-card/50">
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

        {/* Theme Toggle and Colors - Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Combined Theme Toggle Demo */}
          <ComponentSection title="✨ Theme Toggle">
            <Card className="glass">
              <CardContent className="p-0">
                <CombinedThemeToggle />
              </CardContent>
            </Card>
          </ComponentSection>

          {/* Color Palette - Compact */}
          <ComponentSection title="🎨 Color Palette">
            <div className="space-y-4">
              {/* Primary Colors */}
              <div>
                <h4 className="text-sm font-semibold mb-2">Primary Colors</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'Primary', color: 'var(--primary)', description: 'Main brand color' },
                    { name: 'Accent', color: 'var(--accent)', description: 'Secondary accent' },
                  ].map((c) => (
                    <div key={c.name} className="flex items-center gap-2 p-2 rounded border border-border bg-card hover:bg-accent/10 transition-colors">
                      <div className="w-6 h-6 rounded border border-border flex-shrink-0" style={{ backgroundColor: c.color }} />
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">{c.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{c.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Semantic Colors */}
              <div>
                <h4 className="text-sm font-semibold mb-2">Semantic Colors</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'Success', color: 'var(--success)', description: 'Success states' },
                    { name: 'Warning', color: 'var(--warning)', description: 'Warning states' },
                    { name: 'Destructive', color: 'var(--destructive)', description: 'Error states' },
                    { name: 'Secondary', color: 'var(--secondary)', description: 'Secondary elements' },
                  ].map((c) => (
                    <div key={c.name} className="flex items-center gap-2 p-2 rounded border border-border bg-card hover:bg-accent/10 transition-colors">
                      <div className="w-6 h-6 rounded border border-border flex-shrink-0" style={{ backgroundColor: c.color }} />
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">{c.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{c.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Background Colors */}
              <div>
                <h4 className="text-sm font-semibold mb-2">Background Colors</h4>
                <div className="space-y-2">
                  {[
                    { name: 'Background', color: 'var(--background)', description: 'Main background color' },
                    { name: 'Card', color: 'var(--card)', description: 'Card and surface color' },
                  ].map((c) => (
                    <div key={c.name} className="flex items-center gap-2 p-2 rounded border border-border bg-card hover:bg-accent/10 transition-colors">
                      <div className="w-6 h-6 rounded border border-border flex-shrink-0" style={{ backgroundColor: c.color }} />
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">{c.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{c.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ComponentSection>
        </div>

        {/* User Profile & Account Settings */}
        <ComponentSection title="👤 User Profile & Account Settings">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Personal Information Card */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">John Doe</h3>
                      <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" defaultValue="john.doe@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" defaultValue="+1 (555) 123-4567" />
                    </div>
                  </div>

                  <CardFooter className="p-0 pt-2">
                    <div className="flex gap-2">
                      <Button size="sm">Save Changes</Button>
                      <Button size="sm" variant="outline">Cancel</Button>
                    </div>
                  </CardFooter>
                </div>
              </CardContent>
            </Card>

            {/* Security Settings Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Security Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Two-factor authentication</p>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <Button size="sm" variant="outline">Enable</Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Profile Verification</p>
                      <p className="text-sm text-muted-foreground">Your profile has been verified</p>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle2 className="h-4 w-4" />
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="notifications">Email Notifications</Label>
                      <Switch id="notifications" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="marketing">Marketing Emails</Label>
                      <Switch id="marketing" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="security-alerts">Security Alerts</Label>
                      <Switch id="security-alerts" defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </ComponentSection>

        {/* Team Collaboration Hub */}
        <ComponentSection title="👥 Team Collaboration Hub">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Team Members Card */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Team Members</CardTitle>
                  <Badge variant="secondary">3 members</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <Avatar className="h-10 w-10 border-2 border-background">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <Avatar className="h-10 w-10 border-2 border-background">
                      <AvatarFallback>SM</AvatarFallback>
                    </Avatar>
                    <Avatar className="h-10 w-10 border-2 border-background">
                      <AvatarFallback>AL</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">John Doe, Sarah Miller, Alex Lee</p>
                    <p className="text-xs text-muted-foreground">Active team members</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">All systems operational</span>
                    </div>
                    <Badge variant="outline" className="text-xs">Online</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">2 pending invitations</span>
                    </div>
                    <Button size="sm" variant="outline">View</Button>
                  </div>
                </div>

                  <CardFooter className="p-0 pt-2">
                    <div className="flex gap-2">
                      <Button size="sm">
                        <User className="h-4 w-4 mr-2" />
                        Invite Members
                      </Button>
                      <Button size="sm" variant="outline">Manage Team</Button>
                    </div>
                  </CardFooter>
                </div>
              </CardContent>
            </Card>

            {/* Project Status Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Project Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Development Progress</span>
                      <span className="text-sm text-muted-foreground">78%</span>
                    </div>
                    <Progress value={78} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Design Review</span>
                      <span className="text-sm text-muted-foreground">45%</span>
                    </div>
                    <Progress value={45} />
          </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bell className="h-4 w-4 text-blue-500" />
                        <span className="text-sm">Notifications</span>
                      </div>
                      <Switch defaultChecked />
              </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Email Updates</span>
                      </div>
                      <Switch />
                    </div>
                  </div>
              </div>

                  <CardFooter className="p-0 pt-2">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule Meeting
                      </Button>
                      <Button size="sm" variant="outline">
                        <Upload className="h-4 w-4 mr-2" />
                        Share Files
                      </Button>
                    </div>
                  </CardFooter>
                </div>
              </CardContent>
            </Card>
          </div>
        </ComponentSection>

        {/* Charts and Data Management Dashboard */}
        <ComponentSection title="📊 Charts and Data Management">
          <div className="space-y-8">
            {/* Charts Section */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Chart Variants</h3>

              {/* Bar Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Bar Chart (Vertical)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <BarChart
                      data={revenueData}
                      index="month"
                      categories={["revenue", "expenses"]}
                      colors={["primary", "blue"]}
                      valueFormatter={(value) => `$${value.toLocaleString()}`}
                      onValueChange={(value) => {
                        if (value) {
                          toast.info(`Clicked: ${value.categoryClicked}`);
                        }
                      }}
                      className="h-[300px]"
                    />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Bar Chart (Horizontal)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <BarChart
                      data={revenueData.slice(0, 6)}
                      index="month"
                      categories={["revenue"]}
                      colors={["primary"]}
                      valueFormatter={(value) => `$${value.toLocaleString()}`}
                      layout="horizontal"
                      className="h-[300px]"
                    />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Stacked Bar Chart</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <BarChart
                      data={projectProgressOverTime.slice(0, 6)}
                      index="month"
                      categories={["completed", "inProgress", "pending"]}
                      colors={["green", "blue", "yellow"]}
                      stack={true}
                      valueFormatter={(value) => `${value} projects`}
                      className="h-[300px]"
                    />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Bar List</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <BarList
                      data={barListData}
                      valueFormatter={(value) => `${value}%`}
                      showPercentage={true}
                      onValueChange={(item) => {
                        toast.info(`Clicked: ${item.name}`);
                      }}
                      sortOrder="descending"
                    />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Line and Area Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Line Chart</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <LineChart
                      data={projectProgressOverTime}
                      index="month"
                      categories={["completed", "inProgress", "pending"]}
                      colors={["green", "blue", "yellow"]}
                      valueFormatter={(value) => `${value} projects`}
                      onValueChange={(value) => {
                        if (value) {
                          toast.info(`Clicked: ${value.categoryClicked}`);
                        }
                      }}
                      className="h-[300px]"
                    />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Area Chart (Gradient)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <AreaChart
                      data={projectProgressOverTime}
                      index="month"
                      categories={["completed", "inProgress"]}
                      colors={["primary", "blue"]}
                      valueFormatter={(value) => `${value} projects`}
                      fill="gradient"
                      onValueChange={(value) => {
                        if (value) {
                          toast.info(`Clicked: ${value.categoryClicked}`);
                        }
                      }}
                      className="h-[300px]"
                    />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Stacked Area Chart</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <AreaChart
                      data={projectProgressOverTime}
                      index="month"
                      categories={["completed", "inProgress", "pending"]}
                      colors={["green", "blue", "yellow"]}
                      valueFormatter={(value) => `${value} projects`}
                      stack={true}
                      fill="gradient"
                      className="h-[300px]"
                    />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Revenue Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <AreaChart
                      data={revenueData}
                      index="month"
                      categories={["revenue", "expenses"]}
                      colors={["primary", "red"]}
                      valueFormatter={(value) => `$${value.toLocaleString()}`}
                      fill="gradient"
                      className="h-[300px]"
                    />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Donut Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Donut Chart</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <div className="flex justify-center">
                      <DonutChart
                        data={projectStatusDistribution}
                        category="name"
                        value="value"
                        colors={["primary", "blue", "green", "yellow", "red"]}
                        variant="donut"
                        label="Projects"
                        showLabel={true}
                        valueFormatter={(value) => `${value} projects`}
                        onValueChange={(value) => {
                          if (value) {
                            toast.info(`Clicked: ${value.categoryClicked}`);
                          }
                        }}
                        className="h-[250px] w-[250px]"
                      />
                    </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Pie Chart</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                    <div className="flex justify-center">
                      <DonutChart
                        data={projectStatusDistribution}
                        category="name"
                        value="value"
                        colors={["primary", "blue", "green", "yellow", "red"]}
                        variant="pie"
                        valueFormatter={(value) => `${value} projects`}
                        onValueChange={(value) => {
                          if (value) {
                            toast.info(`Clicked: ${value.categoryClicked}`);
                          }
                        }}
                        className="h-[250px] w-[250px]"
                      />
                    </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Actionable Table Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Actionable Table</h3>
                <div className="flex items-center gap-2">
                  {Object.keys(rowSelection).length > 0 && (
                    <Badge variant="secondary">
                      {Object.keys(rowSelection).length} selected
                    </Badge>
                  )}
                  <Button size="sm" variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <TableRoot>
                    <Table>
                      <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                          <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                              <TableHead key={header.id}>
                                {header.isPlaceholder
                                  ? null
                                  : flexRender(
                                      header.column.columnDef.header,
                                      header.getContext()
                                    )}
                              </TableHead>
                            ))}
                          </TableRow>
                        ))}
                      </TableHeader>
                      <TableBody>
                        {table.getRowModel().rows?.length ? (
                          table.getRowModel().rows.map((row) => (
                            <TableRow
                              key={row.id}
                              data-state={row.getIsSelected() && "selected"}
                              onClick={() => row.toggleSelected(!row.getIsSelected())}
                              className={`cursor-pointer select-none ${
                                row.getIsSelected() ? "bg-muted/50" : ""
                              }`}
                            >
                              {row.getVisibleCells().map((cell, index) => (
                                <TableCell
                                  key={cell.id}
                                  className={`relative ${
                                    cell.column.id === "actions" ? "text-right" : ""
                                  }`}
                                  onClick={(e) => {
                                    if (cell.column.id === "actions") {
                                      e.stopPropagation();
                                    }
                                  }}
                                >
                                  {index === 0 && row.getIsSelected() && (
                                    <div className="absolute inset-y-0 left-0 w-0.5 bg-primary" />
                                  )}
                                  {flexRender(
                                    cell.column.columnDef.cell,
                                    cell.getContext()
                                  )}
                                </TableCell>
                              ))}
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell
                              colSpan={columns.length}
                              className="h-24 text-center"
                            >
                              No results.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </TableRoot>

                  {/* Selected rows info */}
                  {Object.keys(rowSelection).length > 0 && (
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">
                        {Object.keys(rowSelection).length} of{" "}
                        {table.getFilteredRowModel().rows.length} row(s) selected
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setRowSelection({})}
                      >
                        Clear selection
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </ComponentSection>

        {/* Communication Interface */}
        <ComponentSection title="💬 Communication Interface">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Message Input Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Send a message</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">

                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="context">Add Context</Label>
                    <div className="relative">
                      <Input id="context" placeholder="@ Add context" />
                      <Button size="sm" variant="ghost" className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0">
                        <User className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Ask, search, or make anything..."
                      rows={4}
                      className="resize-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Attach
                    </Button>
                    <Button size="sm" variant="outline">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Auto
                    </Button>
                    <Button size="sm" variant="outline">
                      <Search className="h-4 w-4 mr-2" />
                      All Sources
                    </Button>
                  </div>
                  <Button size="sm">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Center Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 rotate-180 text-muted-foreground" />
                      <span className="text-sm">Archive</span>
                    </div>
                    <Button size="sm" variant="outline">Archive</Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-orange-500" />
                      <span className="text-sm">Report Issue</span>
                    </div>
                    <Button size="sm" variant="outline">Report</Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">Snooze</span>
                    </div>
                    <Button size="sm" variant="outline">Snooze</Button>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="terms">Terms and Conditions</Label>
                      <Checkbox id="terms" defaultChecked />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      I agree to the terms and conditions
                    </p>
                  </div>
                </div>

                  <CardFooter className="p-0 pt-2">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Menu className="h-4 w-4 mr-2" />
                        More Options
                      </Button>
                      <Button size="sm">
                        <Rocket className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                    </div>
                  </CardFooter>
                </div>
              </CardContent>
            </Card>
          </div>
        </ComponentSection>

        {/* System Configuration */}
        <ComponentSection title="⚙️ System Configuration">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Compute Environment Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Compute Environment</CardTitle>
                <CardDescription>Select the compute environment for your cluster</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">

                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                    <RadioGroup defaultValue="kubernetes" className="mt-1">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="kubernetes" id="k8s" />
                        <Label htmlFor="k8s" className="font-medium">Kubernetes</Label>
                      </div>
                    </RadioGroup>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">
                        Run GPU workloads on a K8s configured cluster. This is the default.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 border rounded-lg opacity-60">
                    <RadioGroup className="mt-1">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="vm" id="vm" disabled />
                        <Label htmlFor="vm" className="font-medium text-muted-foreground">Virtual Machine</Label>
                      </div>
                    </RadioGroup>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">
                        Access a VM configured cluster to run workloads. (Coming soon)
                      </p>
                    </div>
                  </div>
                </div>

                  <CardFooter className="p-0 pt-2">
                    <div className="flex gap-2">
                      <Button size="sm">Save Configuration</Button>
                      <Button size="sm" variant="outline">Reset</Button>
                    </div>
                  </CardFooter>
                </div>
              </CardContent>
            </Card>

            {/* Preferences Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">

                <div className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">How did you hear about us?</p>
                        <p className="text-sm text-muted-foreground">Select the option that best describes how...</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Social Media
              </Button>
                      <Button size="sm" variant="outline">Search Engine</Button>
                      <Button size="sm" variant="outline">Referral</Button>
                      <Button size="sm" variant="outline">Other</Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Price Range</span>
                        <span className="text-sm text-muted-foreground">$200 - $800</span>
                      </div>
                      <Slider
                        value={[400, 600]}
                        max={800}
                        min={200}
                        step={50}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>$200</span>
                        <span>$800</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auto-save">Auto-save</Label>
                      <Switch id="auto-save" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="notifications-pref">Notifications</Label>
                      <Switch id="notifications-pref" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="dark-mode">Dark Mode</Label>
                      <Switch id="dark-mode" defaultChecked />
                    </div>
                  </div>
                </div>

                  <CardFooter className="p-0 pt-2">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Advanced
                      </Button>
                      <Button size="sm">
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Apply Changes
                      </Button>
                    </div>
                  </CardFooter>
                </div>
              </CardContent>
            </Card>
          </div>
        </ComponentSection>

        {/* Typography - Compact */}
        <ComponentSection title="💬 Typography">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-1.5">
                <h1 className="text-xl font-bold">Heading 1</h1>
                <h2 className="text-lg font-bold">Heading 2</h2>
                <h3 className="text-base font-semibold">Heading 3</h3>
                <p className="text-sm">Body text paragraph.</p>
                <p className="text-xs text-muted-foreground">Muted secondary text.</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="space-y-1.5">
                <blockquote className="border-l-2 border-primary pl-2 italic text-xs">
                  "Blockquote example text"
                </blockquote>
                <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">inline code</code>
                <a href="#" className="text-xs text-primary hover:underline block">Link example</a>
                </div>
              </CardContent>
            </Card>
          </div>
        </ComponentSection>

        {/* Icons - Compact Grid */}
        <ComponentSection title="🧠 Icons">
          <div className="grid grid-cols-8 md:grid-cols-12 lg:grid-cols-16 gap-1.5">
            {[Home, Settings, User, Mail, Calendar, Bell, Search, Heart, Star, Zap, Lock, Trash2, Edit, ChevronRight, Upload].map((Icon, i) => (
              <div key={i} className="flex items-center justify-center p-2 rounded border border-border bg-card hover:bg-accent/10 transition-colors">
                <Icon className="w-3.5 h-3.5" />
              </div>
            ))}
          </div>
        </ComponentSection>
      </div>
    </Layout>
  );
};

export default Index;
