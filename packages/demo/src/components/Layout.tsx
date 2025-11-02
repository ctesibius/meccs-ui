import { useNavigate, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { Tabs, TabsList, TabsTrigger, Button } from "@meccs-ui/core";

interface LayoutProps {
  children: React.ReactNode;
  configuratorType?: 'branding' | 'advanced';
  onBrandingClick?: () => void;
  onAdvancedClick?: () => void;
}

export function Layout({ children, configuratorType, onBrandingClick, onAdvancedClick }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();

  // Get current tab value from pathname
  const getCurrentTab = () => {
    if (location.pathname === "/components") return "components";
    if (location.pathname === "/export") return "export";
    if (location.pathname === "/blocks") return "blocks";
    return "home";
  };

  const handleTabChange = (value: string) => {
    switch (value) {
      case "home":
        navigate("/");
        break;
      case "components":
        navigate("/components");
        break;
      case "export":
        navigate("/export");
        break;
      case "blocks":
        navigate("/blocks");
        break;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Shared Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-sidebar-border bg-sidebar text-sidebar-foreground backdrop-blur-sm">
        <div className="container flex h-12 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Logo className="h-8 w-8" />
            <h1 className="text-base font-bold">MECCS UI</h1>
            <nav className="hidden md:flex items-center">
              <Tabs value={getCurrentTab()} onValueChange={handleTabChange} variant="underline">
                <TabsList variant="underline" className="h-auto border-0">
                  <TabsTrigger value="home" variant="line" className="text-xs">
                    Home
                  </TabsTrigger>
                  <TabsTrigger value="components" variant="line" className="text-xs">
                    Components
                  </TabsTrigger>
                  <TabsTrigger value="export" variant="line" className="text-xs">
                    Export
                  </TabsTrigger>
                  <TabsTrigger value="blocks" variant="line" className="text-xs">
                    Blocks
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            {configuratorType && onBrandingClick && onAdvancedClick && (
              <div className="flex items-center gap-1 border border-border rounded-md p-0.5 bg-card shadow-sm">
                <Button
                  variant={configuratorType === 'branding' ? 'default' : 'ghost'}
                  size="sm"
                  className="h-7 px-2 text-xs"
                  onClick={onBrandingClick}
                >
                  Branding
                </Button>
                <Button
                  variant={configuratorType === 'advanced' ? 'default' : 'ghost'}
                  size="sm"
                  className="h-7 px-2 text-xs"
                  onClick={onAdvancedClick}
                >
                  Advanced
                </Button>
              </div>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Page Content */}
      <div className={`main-content bg-background min-h-[calc(100vh-3rem)] flex flex-col ${location.pathname === '/blocks' ? '!mr-0' : ''}`}>
        {children}
      </div>
    </div>
  );
}

