import { ReactNode } from "react";

interface ComponentSectionProps {
  title: string;
  children: ReactNode;
}

export function ComponentSection({ title, children }: ComponentSectionProps) {
  return (
    <section className="space-y-2.5">
      <h2 className="text-base font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
