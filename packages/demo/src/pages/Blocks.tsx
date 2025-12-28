import { useState } from "react";
import { Layout } from "../components/Layout";
import Logo from "../components/Logo";
import { Navbar } from "../components/blocks/navbar";
import { Sidebar } from "../components/blocks/sidebar";
import { MainContent } from "../components/blocks/main";
import { PopoverMenuBlock } from "../components/blocks/PopoverMenuBlock";

export default function Blocks() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [portfolioView, setPortfolioView] = useState<"all" | "active" | "archived">("all");
  const [selectedBlock, setSelectedBlock] = useState<"dashboard" | "popover-menu">("dashboard");

  const handleSectionChange = (section: string) => {
    setActiveSection(section);

    // Handle portfolio sub-sections
    if (section === "all-projects") {
      setPortfolioView("all");
    } else if (section === "active") {
      setPortfolioView("active");
    } else if (section === "archived") {
      setPortfolioView("archived");
    } else if (section === "portfolio") {
      // Default to "all" when clicking on Portfolio parent
      setPortfolioView("all");
    }

    // Set active section to portfolio if clicking on portfolio sub-items
    if (["all-projects", "active", "archived"].includes(section)) {
      setActiveSection("portfolio");
    }
  };

  return (
    <Layout>
      <div className="w-full px-4 py-8 flex flex-col h-full min-h-0 mr-0">
        <div className="mb-6 flex-shrink-0">
          <h1 className="text-3xl font-bold mb-2">Block Showcase</h1>
          <p className="text-muted-foreground mb-4">
            Pre-built UI blocks and patterns built with meccs-ui components
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedBlock("dashboard")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedBlock === "dashboard"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Dashboard Block
            </button>
            <button
              onClick={() => setSelectedBlock("popover-menu")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedBlock === "popover-menu"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Popover Menu Block
            </button>
          </div>
        </div>
        <div className="border border-border rounded-lg overflow-hidden bg-background shadow-lg flex-1 min-h-0 flex flex-col w-full">
          {selectedBlock === "dashboard" ? (
          <div className="w-full h-full border border-border rounded-lg bg-background flex flex-col overflow-hidden">
            {/* Webpage container */}
            <div className="flex h-full relative">
              {isSidebarOpen && (
                <Sidebar
                  activeSection={
                    activeSection === "portfolio"
                      ? portfolioView === "all"
                        ? "all-projects"
                        : portfolioView
                      : activeSection
                  }
                  onSectionChange={handleSectionChange}
                  isSidebarOpen={isSidebarOpen}
                />
              )}
              <div className="flex-1 flex flex-col min-w-0 bg-sidebar">
                <Navbar
                  onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                  isSidebarOpen={isSidebarOpen}
                  activeSection={activeSection}
                  portfolioView={portfolioView}
                />
                <MainContent
                  activeSection={activeSection}
                  portfolioView={portfolioView}
                />
              </div>
              {/* Animated Logo - moves between sidebar and navbar positions */}
              <div
                className={`absolute z-50 pointer-events-none transition-all duration-300 ease-in-out ${
                  isSidebarOpen
                    ? 'left-3 top-[1.8rem] -translate-y-1/2' // Sidebar header position: centered with both text lines (p-3 top + center of text-sm and text-xs combined)
                    : 'left-[3.25rem] top-[1.75rem] -translate-y-1/2' // Navbar position: between menu button (px-4 + h-9) and home icon, centered in h-14
                }`}
              >
                <Logo className={`transition-all duration-300 ${isSidebarOpen ? 'h-12 w-12' : 'h-8 w-8'}`} />
              </div>
            </div>
          </div>
          ) : (
            <div className="w-full h-full overflow-auto">
              <PopoverMenuBlock />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

