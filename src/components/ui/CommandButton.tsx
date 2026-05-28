import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

type CommandButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "ghost" | "danger";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function CommandButton({
  children,
  href,
  variant = "primary",
  className,
  type = "button",
  onClick,
}: CommandButtonProps) {
  const classes = cn(
    "group inline-flex min-h-11 items-center justify-center gap-2 border px-4 py-2 font-mono text-[0.76rem] uppercase tracking-[0.12em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green",
    variant === "primary" &&
      "border-green/45 bg-green/12 text-green shadow-green-glow hover:border-green hover:bg-green/18",
    variant === "ghost" && "border-dust/20 bg-panel/40 text-dust hover:border-amber/55 hover:text-amber",
    variant === "danger" && "border-danger/45 bg-danger/10 text-danger hover:bg-danger/15",
    className,
  );

  const content = (
    <>
      <Zap className="h-4 w-4" aria-hidden />
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
