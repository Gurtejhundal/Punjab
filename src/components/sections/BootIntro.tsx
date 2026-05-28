"use client";

import { useEffect, useState } from "react";
import { TypingText } from "@/components/motion/TypingText";
import { ElectricPulseLine } from "@/components/ui/ElectricPulseLine";
import { bootLines } from "@/lib/copy";

export function BootIntro() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const seen = window.localStorage.getItem("bijlios_boot_seen");
    if (seen === "true") {
      setHidden(true);
    }
  }, []);

  useEffect(() => {
    if (!done) return;
    window.localStorage.setItem("bijlios_boot_seen", "true");
    const timer = window.setTimeout(() => setHidden(true), 900);
    return () => window.clearTimeout(timer);
  }, [done]);

  if (hidden) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-base">
      <button
        type="button"
        onClick={() => setHidden(true)}
        className="absolute right-5 top-5 border border-dust/18 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted transition hover:border-green/45 hover:text-green"
      >
        Skip intro
      </button>
      <div className="w-full max-w-2xl px-6">
        <div className="mb-5 flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-amber">
          <span className="h-2 w-2 rounded-full bg-green shadow-green-glow" />
          command_interface_boot
        </div>
        <TypingText
          lines={bootLines}
          onDone={() => setDone(true)}
          className="min-h-[11rem] whitespace-pre-wrap border border-dust/16 bg-panel/80 p-5 font-mono text-sm leading-7 text-dust shadow-panel-glow"
        />
        <ElectricPulseLine className="mt-4 h-14 w-full opacity-80" />
      </div>
    </div>
  );
}
