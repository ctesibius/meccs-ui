import { ReactNode } from "react";

interface ComponentSectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function ComponentSection({ id, title, description, children }: ComponentSectionProps) {
  return (
    <section id={id} className="mb-16 scroll-mt-24">
      <div className="glass-effect rounded-2xl p-8 transition-smooth hover:shadow-glow">
        <div className="mb-6">
          <h2 className="mb-2">{title}</h2>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
        <div className="space-y-8">
          {children}
        </div>
      </div>
    </section>
  );
}
