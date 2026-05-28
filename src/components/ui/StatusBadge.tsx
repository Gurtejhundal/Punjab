import { cn } from "@/lib/utils";

const statusTone: Record<string, string> = {
  active: "text-green border-green/30 bg-green/10",
  shipped: "text-green border-green/30 bg-green/10",
  prototype: "text-amber border-amber/30 bg-amber/10",
  research: "text-dust border-dust/25 bg-dust/8",
  concept: "text-wire border-wire/30 bg-wire/10",
  standby: "text-muted border-dust/15 bg-panel",
  offline: "text-danger border-danger/30 bg-danger/10",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em]",
        statusTone[status] ?? statusTone.standby,
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current shadow-green-glow" />
      {status}
    </span>
  );
}
