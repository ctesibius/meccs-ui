import { ReactNode } from "react";
import { Label } from "@/components/ui/label";

interface ComponentDemoProps {
  label: string;
  children: ReactNode;
}

export function ComponentDemo({ label, children }: ComponentDemoProps) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      <div className="p-2 rounded-lg border bg-card/50">
        {children}
      </div>
    </div>
  );
}
