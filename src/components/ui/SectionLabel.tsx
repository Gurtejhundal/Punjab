import { cn } from "@/lib/utils";

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-[0.72rem] uppercase tracking-[0.22em] text-amber", className)}>
      {children}
    </p>
  );
}
