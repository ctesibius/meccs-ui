import { ReactNode } from "react";
import { cn } from "@ctesibius/meccs-ui";

interface DashboardLayoutProps {
  children: ReactNode;
  className?: string;
}

export function DashboardLayout({ children, className }: DashboardLayoutProps) {
  return (
    <div className={cn(
      "flex w-full bg-background overflow-hidden",
      "h-full min-h-[600px]",
      className
    )}>
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {children}
      </div>
    </div>
  );
}

