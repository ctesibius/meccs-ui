import type { Meta, StoryObj } from '@storybook/react';
import { ThreeColumnLayout, useThreeColumnLayout } from '@/blocks/layout/ThreeColumnLayout';
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  FileText,
  Search,
  Settings,
  Home,
  Folder,
  File,
  Code,
  Image,
  Music,
  Video,
  Archive,
  Bell,
  User,
  Mail,
  Calendar,
  BarChart3,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const meta = {
  title: 'Application/ThreeColumnLayout',
  component: ThreeColumnLayout,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A 3-column layout system with vertical navbar, sidebar, and main content. Click navbar icons to open sidebars, click sidebar items to display content. Inspired by VS Code and modern admin panels.',
      },
    },
    designTokens: {
      colors: ['--background', '--foreground', '--border', '--sidebar', '--sidebar-foreground', '--muted', '--muted-foreground', '--primary', '--accent'],
      spacing: ['--spacing-2', '--spacing-4', '--spacing-6', '--spacing-72'],
      typography: ['--font-size-sm', '--font-weight-medium'],
    },
    sourceCode: {
      component: 'packages/ui/src/blocks/layout/ThreeColumnLayout.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ThreeColumnLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

// Example content components
const File1Content = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold mb-4">File 1 Content</h2>
    <p className="text-muted-foreground">
      This is the content for File 1. You can display any React component here.
    </p>
  </div>
);

const File2Content = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold mb-4">File 2 Content</h2>
    <p className="text-muted-foreground">
      This is the content for File 2. The content area can show different components based on sidebar selection.
    </p>
  </div>
);

const SearchResultsContent = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold mb-4">Search Results</h2>
    <div className="space-y-2">
      <div className="p-4 border border-border rounded-lg">
        <h3 className="font-semibold">Result 1</h3>
        <p className="text-sm text-muted-foreground">Search result description...</p>
      </div>
      <div className="p-4 border border-border rounded-lg">
        <h3 className="font-semibold">Result 2</h3>
        <p className="text-sm text-muted-foreground">Search result description...</p>
      </div>
    </div>
  </div>
);

const SettingsContent = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold mb-4">Settings</h2>
    <div className="space-y-4">
      <div className="p-4 border border-border rounded-lg">
        <h3 className="font-semibold mb-2">General Settings</h3>
        <p className="text-sm text-muted-foreground">Configure general application settings</p>
      </div>
      <div className="p-4 border border-border rounded-lg">
        <h3 className="font-semibold mb-2">Privacy Settings</h3>
        <p className="text-sm text-muted-foreground">Manage privacy and security options</p>
      </div>
    </div>
  </div>
);

// Sidebar item component that uses the context
const SidebarItemWithContent = ({ contentId, children }: { contentId: string; children: React.ReactNode }) => {
  const { setContent } = useThreeColumnLayout();
  return (
    <SidebarMenuButton onClick={() => setContent(contentId)}>
      {children}
    </SidebarMenuButton>
  );
};

export const Default: Story = {
  render: () => {
    const navbarItems = [
      { id: 'files', icon: <FileText />, label: 'Files' },
      { id: 'search', icon: <Search />, label: 'Search' },
      { id: 'settings', icon: <Settings />, label: 'Settings' },
    ];

    const sidebarContent = {
      files: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Files</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file1">
                    <File className="h-4 w-4" />
                    <span>File 1</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file2">
                    <File className="h-4 w-4" />
                    <span>File 2</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      search: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Search</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="search-results">
                    <Search className="h-4 w-4" />
                    <span>Search Results</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      settings: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="settings-content">
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
    };

    const contentMap = {
      file1: <File1Content />,
      file2: <File2Content />,
      'search-results': <SearchResultsContent />,
      'settings-content': <SettingsContent />,
    };

    return (
      <ThreeColumnLayout
        navbarItems={navbarItems}
        sidebarContent={sidebarContent}
        contentMap={contentMap}
      />
    );
  },
};

export const WithNestedMenu: Story = {
  render: () => {
    const navbarItems = [
      { id: 'files', icon: <FileText />, label: 'Files' },
      { id: 'settings', icon: <Settings />, label: 'Settings' },
    ];

    const sidebarContent = {
      files: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Documents</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file1">
                    <File className="h-4 w-4" />
                    <span>Document 1</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file2">
                    <File className="h-4 w-4" />
                    <span>Document 2</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="project1">
                    <Folder className="h-4 w-4" />
                    <span>Project 1</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="project2">
                    <Folder className="h-4 w-4" />
                    <span>Project 2</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      settings: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="settings-content">
                    <Settings className="h-4 w-4" />
                    <span>General</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="settings-content">
                    <User className="h-4 w-4" />
                    <span>Privacy</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
    };

    const contentMap = {
      file1: <File1Content />,
      file2: <File2Content />,
      project1: (
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Project 1</h2>
          <p className="text-muted-foreground">Project 1 content</p>
        </div>
      ),
      project2: (
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Project 2</h2>
          <p className="text-muted-foreground">Project 2 content</p>
        </div>
      ),
      'settings-content': <SettingsContent />,
    };

    return (
      <ThreeColumnLayout
        navbarItems={navbarItems}
        sidebarContent={sidebarContent}
        contentMap={contentMap}
      />
    );
  },
};

export const WithBadges: Story = {
  render: () => {
    const navbarItems = [
      {
        id: 'files',
        icon: <FileText />,
        label: 'Files',
        badge: <Badge variant="secondary" className="h-4 w-4 p-0 flex items-center justify-center text-xs">3</Badge>
      },
      {
        id: 'notifications',
        icon: <Bell />,
        label: 'Notifications',
        badge: <Badge variant="destructive" className="h-4 w-4 p-0 flex items-center justify-center text-xs">!</Badge>
      },
      { id: 'settings', icon: <Settings />, label: 'Settings' },
    ];

    const sidebarContent = {
      files: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Files</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file1">
                    <File className="h-4 w-4" />
                    <span>File 1</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file2">
                    <File className="h-4 w-4" />
                    <span>File 2</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      notifications: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Notifications</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="notifications-content">
                    <Bell className="h-4 w-4" />
                    <span>All Notifications</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      settings: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="settings-content">
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
    };

    const contentMap = {
      file1: <File1Content />,
      file2: <File2Content />,
      'notifications-content': (
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Notifications</h2>
          <p className="text-muted-foreground">Your notifications appear here</p>
        </div>
      ),
      'settings-content': <SettingsContent />,
    };

    return (
      <ThreeColumnLayout
        navbarItems={navbarItems}
        sidebarContent={sidebarContent}
        contentMap={contentMap}
      />
    );
  },
};

export const WithDefaultOpen: Story = {
  render: () => {
    const navbarItems = [
      { id: 'files', icon: <FileText />, label: 'Files' },
      { id: 'search', icon: <Search />, label: 'Search' },
    ];

    const sidebarContent = {
      files: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Files</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file1">
                    <File className="h-4 w-4" />
                    <span>File 1</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file2">
                    <File className="h-4 w-4" />
                    <span>File 2</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      search: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Search</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="search-results">
                    <Search className="h-4 w-4" />
                    <span>Search Results</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
    };

    const contentMap = {
      file1: <File1Content />,
      file2: <File2Content />,
      'search-results': <SearchResultsContent />,
    };

    return (
      <ThreeColumnLayout
        navbarItems={navbarItems}
        sidebarContent={sidebarContent}
        contentMap={contentMap}
        defaultNavbarItemId="files"
        defaultContentId="file1"
      />
    );
  },
};

export const MultipleIcons: Story = {
  render: () => {
    const navbarItems = [
      { id: 'home', icon: <Home />, label: 'Home' },
      { id: 'files', icon: <FileText />, label: 'Files' },
      { id: 'search', icon: <Search />, label: 'Search' },
      { id: 'settings', icon: <Settings />, label: 'Settings' },
      { id: 'notifications', icon: <Bell />, label: 'Notifications' },
      { id: 'calendar', icon: <Calendar />, label: 'Calendar' },
      { id: 'analytics', icon: <BarChart3 />, label: 'Analytics' },
    ];

    const sidebarContent = {
      home: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Home</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="home-content">
                    <Home className="h-4 w-4" />
                    <span>Dashboard</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      files: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Files</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file1">
                    <File className="h-4 w-4" />
                    <span>File 1</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="file2">
                    <File className="h-4 w-4" />
                    <span>File 2</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      search: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Search</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="search-results">
                    <Search className="h-4 w-4" />
                    <span>Search Results</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      settings: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="settings-content">
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      notifications: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Notifications</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="notifications-content">
                    <Bell className="h-4 w-4" />
                    <span>All Notifications</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      calendar: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Calendar</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="calendar-content">
                    <Calendar className="h-4 w-4" />
                    <span>Calendar View</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
      analytics: (
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Analytics</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarItemWithContent contentId="analytics-content">
                    <BarChart3 className="h-4 w-4" />
                    <span>Analytics Dashboard</span>
                  </SidebarItemWithContent>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      ),
    };

    const contentMap = {
      'home-content': (
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Home Dashboard</h2>
          <p className="text-muted-foreground">Welcome to your dashboard</p>
        </div>
      ),
      file1: <File1Content />,
      file2: <File2Content />,
      'search-results': <SearchResultsContent />,
      'settings-content': <SettingsContent />,
      'notifications-content': (
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Notifications</h2>
          <p className="text-muted-foreground">Your notifications appear here</p>
        </div>
      ),
      'calendar-content': (
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Calendar</h2>
          <p className="text-muted-foreground">Calendar view content</p>
        </div>
      ),
      'analytics-content': (
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Analytics</h2>
          <p className="text-muted-foreground">Analytics dashboard content</p>
        </div>
      ),
    };

    return (
      <ThreeColumnLayout
        navbarItems={navbarItems}
        sidebarContent={sidebarContent}
        contentMap={contentMap}
      />
    );
  },
};

