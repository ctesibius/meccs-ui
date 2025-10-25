import { ReactNode } from "react";

interface ComponentDemoProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function ComponentDemo({ title, description, children }: ComponentDemoProps) {
  return (
    <div className="space-y-3">
      <div>
        <h4 className="font-medium">{title}</h4>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="rounded-xl border border-border bg-card/50 p-6">
        {children}
      </div>
    </div>
  );
}
