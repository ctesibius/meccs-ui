import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@ctesibius/meccs-ui";
import { useState, useEffect } from "react";

export function GlassBreadcrumb() {
  const navigate = useNavigate();
  const location = useLocation();
  const [history, setHistory] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Route to breadcrumb mapping
  const routeMap: Record<string, { section: string; page: string }> = {
    "/portfolio": { section: "Work Management", page: "Portfolio" },
    "/timeline": { section: "Work Management", page: "Timeline" },
    "/reports": { section: "Work Management", page: "Reports" },
    "/labors": { section: "Work Management", page: "Labors" },
    "/data-resources": { section: "Data Management", page: "Data Resources" },
    "/query-manager": { section: "Data Management", page: "Query Manager" },
    "/data-mapping": { section: "Mapping", page: "Data Mapping" },
    "/project-mapping": { section: "Mapping", page: "Project Mapping" },
    "/report-builder": { section: "App Builder", page: "Report Builder" },
    "/project-builder": { section: "App Builder", page: "Project Builder" },
    "/dashboard-builder": { section: "App Builder", page: "Dashboard Builder" },
  };

  // Handle project detail route
  const isProjectDetail = location.pathname.startsWith("/project/");
  const breadcrumbData = isProjectDetail
    ? { section: "Work Management", page: "Project Detail" }
    : routeMap[location.pathname] || { section: "Home", page: "Dashboard" };

  // Update history when route changes
  useEffect(() => {
    setHistory((prev) => {
      // If navigating to a new route (not back/forward), add to history
      if (prev.length === 0 || prev[prev.length - 1] !== location.pathname) {
        const newHistory = [...prev, location.pathname];
        setCurrentIndex(newHistory.length - 1);
        return newHistory;
      }
      return prev;
    });
  }, [location.pathname]);

  const handleBack = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      navigate(history[newIndex]);
    }
  };

  const handleForward = () => {
    if (currentIndex < history.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      navigate(history[newIndex]);
    }
  };

  const canGoBack = currentIndex > 0;
  const canGoForward = currentIndex < history.length - 1;

  return (
    <>
      <style>{`
        .glass-breadcrumb-container {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px;
          border-radius: 99em;
          background-color: color-mix(in oklch, var(--background) 12%, transparent);
          backdrop-filter: blur(8px) saturate(150%);
          -webkit-backdrop-filter: blur(8px) saturate(150%);
          box-shadow:
            inset 0 0 0 1px color-mix(in oklch, var(--foreground) 10%, transparent),
            inset 0.9px 1.5px 0px -1px color-mix(in oklch, var(--foreground) 90%, transparent),
            inset -1px -1px 0px -1px color-mix(in oklch, var(--foreground) 80%, transparent),
            inset -1.5px -4px 0.5px -3px color-mix(in oklch, var(--foreground) 60%, transparent),
            inset -0.15px -0.5px 2px 0px color-mix(in oklch, var(--foreground) 12%, transparent),
            inset -0.75px 1.25px 0px -1px color-mix(in oklch, var(--foreground) 20%, transparent),
            inset 0px 1.5px 2px -1px color-mix(in oklch, var(--foreground) 20%, transparent),
            inset 1px -3.25px 0.5px -2px color-mix(in oklch, var(--foreground) 10%, transparent),
            0px 0.5px 2.5px 0px color-mix(in oklch, var(--foreground) 10%, transparent),
            0px 3px 8px 0px color-mix(in oklch, var(--foreground) 8%, transparent);
        }

        .breadcrumb-nav-button {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--foreground);
          cursor: pointer;
          transition: all 200ms ease;
          flex-shrink: 0;
        }

        .breadcrumb-nav-button:hover:not(:disabled) {
          background-color: color-mix(in oklch, var(--accent) 30%, transparent);
          color: var(--primary);
        }

        .breadcrumb-nav-button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .breadcrumb-text {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 0 12px;
          font-size: 14px;
          color: var(--foreground);
          white-space: nowrap;
        }

        .breadcrumb-separator {
          color: color-mix(in oklch, var(--foreground) 40%, transparent);
          margin: 0 2px;
        }

        .breadcrumb-link {
          color: color-mix(in oklch, var(--foreground) 70%, transparent);
          text-decoration: none;
          transition: color 200ms ease;
        }

        .breadcrumb-link:hover {
          color: var(--primary);
        }

        .breadcrumb-page {
          color: var(--foreground);
          font-weight: 500;
        }
      `}</style>
      <div className="glass-breadcrumb-container">
        <button
          className="breadcrumb-nav-button"
          onClick={handleBack}
          disabled={!canGoBack}
          aria-label="Go back"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          className="breadcrumb-nav-button"
          onClick={handleForward}
          disabled={!canGoForward}
          aria-label="Go forward"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <div className="breadcrumb-text">
          {breadcrumbData.section !== "Home" && (
            <>
              <a
                href="#"
                className="breadcrumb-link"
                onClick={(e) => {
                  e.preventDefault();
                  const sectionRoute = Object.entries(routeMap).find(
                    ([_, data]) => data.section === breadcrumbData.section
                  )?.[0];
                  if (sectionRoute) navigate(sectionRoute);
                }}
              >
                {breadcrumbData.section}
              </a>
              <span className="breadcrumb-separator">/</span>
            </>
          )}
          <span className="breadcrumb-page">{breadcrumbData.page}</span>
        </div>
      </div>
    </>
  );
}


