import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";

type CyberWindowProps = {
  title?: string;
  eyebrow?: string;
  status?: "active" | "standby" | "prototype" | "offline";
  children: React.ReactNode;
  className?: string;
};

export function CyberWindow({ title, eyebrow, status = "active", children, className }: CyberWindowProps) {
  return (
    <section className={cn("relative overflow-hidden border border-dust/15 bg-panel/86 shadow-panel-glow backdrop-blur-md", className)}>
      <div className="absolute inset-0 bg-grid-metal metal-grid opacity-35" aria-hidden />
      <div className="relative flex items-center justify-between border-b border-dust/12 px-4 py-3">
        <div>
          {eyebrow ? <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">{eyebrow}</p> : null}
          {title ? <h2 className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-dust">{title}</h2> : null}
        </div>
        <StatusBadge status={status} />
      </div>
      <div className="relative">{children}</div>
      <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-amber/55" aria-hidden />
      <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-green/45" aria-hidden />
    </section>
  );
}
