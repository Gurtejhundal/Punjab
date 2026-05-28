import { cn } from "@/lib/utils";

export function PageShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return <main className={cn("min-h-screen bg-base pt-24", className)}>{children}</main>;
}
