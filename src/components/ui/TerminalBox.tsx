import { cn } from "@/lib/utils";

type TerminalBoxProps = {
  lines: string[];
  prompt?: string;
  className?: string;
};

export function TerminalBox({ lines, prompt = ">", className }: TerminalBoxProps) {
  return (
    <div className={cn("border border-dust/15 bg-base/70 p-4 font-mono text-sm text-dust", className)}>
      {lines.map((line) => (
        <p key={line} className="leading-7">
          <span className="text-green">{prompt}</span> {line}
        </p>
      ))}
    </div>
  );
}
