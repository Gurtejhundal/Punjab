import { cn } from "@/lib/utils";

export function ModuleCard({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("border border-dust/12 bg-surface/72 p-4 transition hover:border-green/35", className)}>
      <div className="mb-8 h-1.5 w-1.5 rounded-full bg-green shadow-green-glow" />
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-dust">{label}</p>
    </div>
  );
}
