import { useState } from "react";
import { FloatingConfigPanel } from "../components/FloatingConfigPanel";
import { BrandingConfigPanel } from "../components/BrandingConfigPanel";
import { ThemeComparisonDemo } from "../components/ThemeComparisonDemo";
import { CombinedThemeToggle } from "../components/CombinedThemeToggle";
import { Button } from "@meccs-ui/core";
import { Settings, Package, Palette } from "lucide-react";
import { useDesignSystem } from "@meccs-ui/core";
import { ComponentSection } from "../components/ComponentSection";
import { ComponentDemo } from "../components/ComponentDemo";
import { Input } from "@meccs-ui/core";
import { Textarea } from "@meccs-ui/core";
import { Label } from "@meccs-ui/core";
import { Switch } from "@meccs-ui/core";
import { Checkbox } from "@meccs-ui/core";
import { RadioGroup, RadioGroupItem } from "@meccs-ui/core";
import { Slider } from "@meccs-ui/core";
import { Progress } from "@meccs-ui/core";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@meccs-ui/core";
import { Card } from "@meccs-ui/core";
import { Badge } from "@meccs-ui/core";
import { Avatar, AvatarFallback, AvatarImage } from "@meccs-ui/core";
import { Separator } from "@meccs-ui/core";
import { Alert, AlertDescription, AlertTitle } from "@meccs-ui/core";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@meccs-ui/core";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@meccs-ui/core";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@meccs-ui/core";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@meccs-ui/core";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@meccs-ui/core";
import { toast } from "sonner";
import { Toggle } from "@meccs-ui/core";
import { ScrollArea } from "@meccs-ui/core";
import { Skeleton } from "@meccs-ui/core";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@meccs-ui/core";
import { Popover, PopoverContent, PopoverTrigger } from "@meccs-ui/core";
import { Play, Pause, Heart, Star, Sparkles, Zap, Rocket, Bell, User, Mail, Lock, Search, Upload, AlertCircle, CheckCircle2, Info, XCircle, Loader2, ChevronRight, Menu, Home, Calendar, Trash2, Edit, Bold, Italic } from "lucide-react";
import { Layout } from "../components/Layout";

const Index = () => {
  const [sliderValue, setSliderValue] = useState([50]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isBrandingConfigOpen, setIsBrandingConfigOpen] = useState(false);
  const [configuratorType, setConfiguratorType] = useState<'branding' | 'advanced'>('branding');
  const { tokens } = useDesignSystem();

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
            <CombinedThemeToggle />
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
            <Card className="p-6 bg-card">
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

                <div className="flex gap-2 pt-2">
                  <Button size="sm">Save Changes</Button>
                  <Button size="sm" variant="outline">Cancel</Button>
                </div>
              </div>
            </Card>

            {/* Security Settings Card */}
            <Card className="p-6 bg-card">
              <div className="space-y-4">
                <h3 className="font-semibold">Security Settings</h3>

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
              </div>
            </Card>
          </div>
        </ComponentSection>

        {/* Team Collaboration Hub */}
        <ComponentSection title="👥 Team Collaboration Hub">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Team Members Card */}
            <Card className="p-6 bg-card">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Team Members</h3>
                  <Badge variant="secondary">3 members</Badge>
                </div>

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

                <div className="flex gap-2 pt-2">
                  <Button size="sm">
                    <User className="h-4 w-4 mr-2" />
                    Invite Members
                  </Button>
                  <Button size="sm" variant="outline">Manage Team</Button>
                </div>
              </div>
            </Card>

            {/* Project Status Card */}
            <Card className="p-6 bg-card">
              <div className="space-y-4">
                <h3 className="font-semibold">Project Status</h3>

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

                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Meeting
                  </Button>
                  <Button size="sm" variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Share Files
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </ComponentSection>

        {/* Data Management Dashboard */}
        <ComponentSection title="📊 Data Management Dashboard">
          <div className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search projects, users, or files..." className="pl-10" />
                </div>
              </div>
              <div className="flex gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Projects</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            {/* Data Table */}
            <Card className="bg-card">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Recent Projects</h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">12 projects</Badge>
                    <Button size="sm" variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
          </div>

                <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                        <TableHead>Project</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Team</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                        <TableCell className="font-medium">E-commerce Platform</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            Active
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex -space-x-2">
                            <Avatar className="h-6 w-6 border-2 border-background">
                              <AvatarFallback className="text-xs">JD</AvatarFallback>
                            </Avatar>
                            <Avatar className="h-6 w-6 border-2 border-background">
                              <AvatarFallback className="text-xs">SM</AvatarFallback>
                            </Avatar>
                            <Avatar className="h-6 w-6 border-2 border-background">
                              <AvatarFallback className="text-xs">AL</AvatarFallback>
                            </Avatar>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={78} className="w-16" />
                            <span className="text-sm text-muted-foreground">78%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">2 hours ago</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Mobile App Redesign</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-blue-600 border-blue-600">
                            In Review
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex -space-x-2">
                            <Avatar className="h-6 w-6 border-2 border-background">
                              <AvatarFallback className="text-xs">SM</AvatarFallback>
                            </Avatar>
                            <Avatar className="h-6 w-6 border-2 border-background">
                              <AvatarFallback className="text-xs">AL</AvatarFallback>
                            </Avatar>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={45} className="w-16" />
                            <span className="text-sm text-muted-foreground">45%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">1 day ago</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                </TableRow>
                <TableRow>
                        <TableCell className="font-medium">API Documentation</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-gray-600 border-gray-600">
                            Completed
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex -space-x-2">
                            <Avatar className="h-6 w-6 border-2 border-background">
                              <AvatarFallback className="text-xs">JD</AvatarFallback>
                            </Avatar>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={100} className="w-16" />
                            <span className="text-sm text-muted-foreground">100%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">3 days ago</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                </TableRow>
              </TableBody>
            </Table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-4">
                  <p className="text-sm text-muted-foreground">Showing 1-3 of 12 projects</p>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <ChevronRight className="h-4 w-4 rotate-180" />
                    </Button>
                    <Button size="sm" variant="outline">1</Button>
                    <Button size="sm" variant="outline">2</Button>
                    <Button size="sm" variant="outline">3</Button>
                    <Button size="sm" variant="outline">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </ComponentSection>

        {/* Communication Interface */}
        <ComponentSection title="💬 Communication Interface">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Message Input Card */}
            <Card className="p-6 bg-card">
              <div className="space-y-4">
                <h3 className="font-semibold">Send a message</h3>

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
            </Card>

            {/* Action Center Card */}
            <Card className="p-6 bg-card">
              <div className="space-y-4">
                <h3 className="font-semibold">Quick Actions</h3>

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

                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline">
                    <Menu className="h-4 w-4 mr-2" />
                    More Options
                  </Button>
                  <Button size="sm">
                    <Rocket className="h-4 w-4 mr-2" />
                    Send
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </ComponentSection>

        {/* System Configuration */}
        <ComponentSection title="⚙️ System Configuration">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Compute Environment Card */}
            <Card className="p-6 bg-card">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Compute Environment</h3>
                  <p className="text-sm text-muted-foreground">Select the compute environment for your cluster</p>
                </div>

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

                <div className="flex gap-2 pt-2">
                  <Button size="sm">Save Configuration</Button>
                  <Button size="sm" variant="outline">Reset</Button>
                </div>
              </div>
            </Card>

            {/* Preferences Card */}
            <Card className="p-6 bg-card">
              <div className="space-y-4">
                <h3 className="font-semibold">Preferences</h3>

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

                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    Advanced
                  </Button>
                  <Button size="sm">
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Apply Changes
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </ComponentSection>

        {/* Typography - Compact */}
        <ComponentSection title="💬 Typography">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Card className="p-6 bg-card">
              <div className="space-y-1.5">
                <h1 className="text-xl font-bold">Heading 1</h1>
                <h2 className="text-lg font-bold">Heading 2</h2>
                <h3 className="text-base font-semibold">Heading 3</h3>
                <p className="text-sm">Body text paragraph.</p>
                <p className="text-xs text-muted-foreground">Muted secondary text.</p>
              </div>
            </Card>
            <Card className="p-6 bg-card">
              <div className="space-y-1.5">
                <blockquote className="border-l-2 border-primary pl-2 italic text-xs">
                  "Blockquote example text"
                </blockquote>
                <code className="bg-muted px-1.5 py-0.5 rounded text-xs font-mono">inline code</code>
                <a href="#" className="text-xs text-primary hover:underline block">Link example</a>
              </div>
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
