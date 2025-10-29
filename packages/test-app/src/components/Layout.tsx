import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@meccs-ui/core';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/forms', label: 'Forms' },
    { path: '/navigation', label: 'Navigation' },
    { path: '/overlays', label: 'Overlays' },
    { path: '/data-display', label: 'Data Display' },
    { path: '/feedback', label: 'Feedback' },
    { path: '/utility', label: 'Utility' },
    { path: '/hooks', label: 'Hooks' },
    { path: '/theme', label: 'Theme' },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
        <div className="p-4 border-b border-sidebar-border">
          <h1 className="text-xl font-bold text-sidebar-foreground">MECCS UI</h1>
          <p className="text-sm text-muted-foreground">Test App</p>
        </div>
        <nav className="flex-1 p-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-4 py-2 rounded-md mb-1 transition-colors ${
                location.pathname === item.path
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <header className="h-16 bg-sidebar border-b border-sidebar-border flex items-center px-4">
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground">
              {navItems.find((item) => item.path === location.pathname)?.label || 'Test App'}
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-full"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-8 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

