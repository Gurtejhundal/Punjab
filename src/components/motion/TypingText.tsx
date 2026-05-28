"use client";

import { useEffect, useMemo, useState } from "react";

type TypingTextProps = {
  lines: string[];
  prompt?: string;
  speed?: number;
  className?: string;
  onDone?: () => void;
};

export function TypingText({ lines, prompt = ">", speed = 34, className, onDone }: TypingTextProps) {
  const full = useMemo(() => lines.map((line) => `${prompt} ${line}`).join("\n"), [lines, prompt]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(full.length);
      onDone?.();
      return;
    }

    if (count >= full.length) {
      onDone?.();
      return;
    }

    const delay = full[count] === "\n" ? 180 : speed;
    const timer = window.setTimeout(() => setCount((current) => current + 1), delay);
    return () => window.clearTimeout(timer);
  }, [count, full, onDone, speed]);

  return (
    <pre className={className}>
      {full.slice(0, count)}
      <span className="ml-1 inline-block h-[1em] w-[0.55em] translate-y-0.5 animate-pulse bg-green" />
    </pre>
  );
}
