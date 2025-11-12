import { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { TopNavbar } from "./TopNavbar";
import Logo from "./Logo";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ctesibius/meccs-ui";
import { Separator } from "@ctesibius/meccs-ui";
import { cn } from "@ctesibius/meccs-ui";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <>
      <style>{`
        .grid-wrapper {
          min-height: 100%;
          width: 100%;
          position: relative;
          background-color: var(--background);
        }

        .grid-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          background-image:
            linear-gradient(to right, color-mix(in oklch, var(--border) 50%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in oklch, var(--border) 50%, transparent) 1px, transparent 1px);
          background-size: 20px 30px;
          -webkit-mask-image: radial-gradient(
            ellipse 70% 60% at 50% 0%,
            #000 60%,
            transparent 100%
          );
          mask-image: radial-gradient(
            ellipse 70% 60% at 50% 0%,
            #000 60%,
            transparent 100%
          );
        }

        .layout-content {
          position: relative;
          z-index: 1;
          background: linear-gradient(
            to bottom right,
            var(--background) 0%,
            color-mix(in oklch, var(--background) 85%, var(--border)) 50%,
            color-mix(in oklch, var(--primary) 20%, var(--background)) 100%
          );
        }

        .sidebar-glass {
          background-color: color-mix(in oklch, var(--background) 40%, transparent);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
      `}</style>
      <div className="grid-wrapper h-screen flex overflow-hidden">
        <div className="grid-background" />
        <div className="layout-content h-full w-full flex">
          {/* Sidebar - Full height, independent */}
          <aside
            className={cn(
              "border-r border-border flex flex-col transition-all duration-300 ease-in-out sidebar-glass",
              isSidebarOpen ? "w-64" : "w-0 overflow-hidden"
            )}
          >
            {/* Sidebar Header with Logo and Workspace */}
            {isSidebarOpen && (
              <>
                <div className="h-16 flex items-center gap-3 px-4 flex-shrink-0">
                  <Logo className="h-8 w-8 flex-shrink-0" />
                  <Select defaultValue="workspace-1">
                    <SelectTrigger className="h-8 flex-1 text-sm">
                      <SelectValue placeholder="Select workspace" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="workspace-1">Keitoto Studio</SelectItem>
                      <SelectItem value="workspace-2">Project Alpha</SelectItem>
                      <SelectItem value="workspace-3">Team Beta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator className="mx-4" />
              </>
            )}

            {/* Sidebar Content */}
            {isSidebarOpen && <Sidebar />}
          </aside>

          {/* Main Content Area - Contains Navbar and Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Top Navbar - Only above main content */}
            <div className="h-16 flex-shrink-0 sticky top-0 z-10">
              <TopNavbar isSidebarOpen={isSidebarOpen} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

