import type { Meta, StoryObj } from '@storybook/react';
import {
  Sidebar,
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Home, Settings, User, Search, Bell, Mail, ChevronRight } from 'lucide-react';

const meta = {
  title: 'Design System/Navigation/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A sidebar component for navigation with multiple variants and structural options.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Navigation</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
          <p className="mt-4">Main content area</p>
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const WithBrand: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <SidebarBrand
              appName="My App"
              companyName="Company Inc"
              logoFallback="MA"
            />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Navigation</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const WithGroups: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Navigation</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Home className="h-4 w-4" />
                      <span>Home</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>Settings</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const WithInput: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <SidebarInput placeholder="Search..." />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const WithSubMenu: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Navigation</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                  <ChevronRight className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton>General</SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton>Privacy</SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const MenuButtonVariants: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Button Variants</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton variant="default">
                  <Home className="h-4 w-4" />
                  <span>Default</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton variant="outline">
                  <User className="h-4 w-4" />
                  <span>Outline</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <Settings className="h-4 w-4" />
                  <span>Active</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const MenuButtonSizes: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Button Sizes</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="sm">
                  <Home className="h-4 w-4" />
                  <span>Small</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="default">
                  <User className="h-4 w-4" />
                  <span>Default</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg">
                  <Settings className="h-4 w-4" />
                  <span>Large</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const WithBadge: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Navigation</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Bell className="h-4 w-4" />
                  <span>Notifications</span>
                  <SidebarMenuBadge>3</SidebarMenuBadge>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Mail className="h-4 w-4" />
                  <span>Messages</span>
                  <SidebarMenuBadge>12</SidebarMenuBadge>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const VariantSidebar: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar variant="sidebar">
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Sidebar Variant</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const VariantFloating: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar variant="floating">
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Floating Variant</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const VariantInset: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar variant="inset">
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Inset Variant</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const CollapsibleOffcanvas: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar collapsible="offcanvas">
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Offcanvas</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const CollapsibleIcon: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Icon Mode</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const CollapsibleNone: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <Sidebar collapsible="none">
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Non-collapsible</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <div className="flex-1 p-4">
          <p>Sidebar cannot be collapsed</p>
        </div>
      </div>
    </SidebarProvider>
  ),
};

export const SideRight: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[400px]">
        <div className="flex-1 p-4">
          <SidebarTrigger />
          <p className="mt-4">Main content area</p>
        </div>
        <Sidebar side="right">
          <SidebarHeader>
            <h2 className="text-lg font-semibold">Right Side</h2>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
      </div>
    </SidebarProvider>
  ),
};

export const CompleteStructure: Story = {
  render: () => (
    <SidebarProvider>
      <div className="flex h-[500px]">
        <Sidebar>
          <SidebarHeader>
            <SidebarBrand
              appName="My App"
              companyName="Company Inc"
              logoFallback="MA"
            />
            <SidebarSeparator />
            <SidebarInput placeholder="Search..." />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <Home className="h-4 w-4" />
                      <span>Home</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>Settings</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                      <ChevronRight className="ml-auto h-4 w-4" />
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>General</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>Privacy</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Bell className="h-4 w-4" />
                      <span>Notifications</span>
                      <SidebarMenuBadge>3</SidebarMenuBadge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="h-4 w-4" />
                  <span>Footer Item</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <div className="flex-1 p-4">
          <SidebarTrigger />
          <p className="mt-4">Main content area</p>
        </div>
      </div>
    </SidebarProvider>
  ),
};

