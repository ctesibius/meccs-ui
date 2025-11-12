import { Button, Badge } from "@ctesibius/meccs-ui";
import { Bell } from "lucide-react";
import { AnimatedBurgerButton } from "./AnimatedBurgerButton";
import { LiquidSearchInput } from "./LiquidSearchInput";
import { GlassBreadcrumb } from "./GlassBreadcrumb";

interface TopNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function TopNavbar({ isSidebarOpen, onToggleSidebar }: TopNavbarProps) {
  return (
    <div className="h-full flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <AnimatedBurgerButton
          isActive={isSidebarOpen}
          onClick={onToggleSidebar}
          className="h-9 w-9 flex-shrink-0"
        />
        <GlassBreadcrumb />
      </div>

      <div className="flex items-center gap-3">
        <LiquidSearchInput />
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-xs">
            3
          </Badge>
        </Button>
      </div>
    </div>
  );
}
