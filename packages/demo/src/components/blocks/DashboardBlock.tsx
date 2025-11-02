import { useState } from "react";
import { DashboardLayout } from "./layout";
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";
import { MainContent } from "./main";

export function DashboardBlock() {
  const [activeSection, setActiveSection] = useState<string>("home");

  return (
    <DashboardLayout>
      <div className="flex h-full">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar />
          <MainContent />
        </div>
      </div>
    </DashboardLayout>
  );
}

