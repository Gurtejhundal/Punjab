"use client";

import { useState } from "react";
import { TypingText } from "@/components/motion/TypingText";
import { CommandButton } from "@/components/ui/CommandButton";
import { CyberWindow } from "@/components/ui/CyberWindow";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";

export function ContactTerminalCTA() {
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="image-fallback absolute inset-0 opacity-32" style={{ backgroundImage: `url(${assets.home.ctaGrid})` }} aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <SectionLabel>[05] CONTACT NODE</SectionLabel>
          <h2 className="mt-4 max-w-xl font-heading text-4xl leading-tight text-dust sm:text-5xl">Send the build request through the terminal.</h2>
        </div>
        <CyberWindow title="contact_terminal" eyebrow="request channel" status={sent ? "active" : "standby"}>
          <div className="p-5">
            <div className="border border-dust/15 bg-base/70 p-4">
              <TypingText
                lines={['send --project "serious_build" --to gurtej', "request_status: ready"]}
                speed={28}
                className="min-h-16 whitespace-pre-wrap font-mono text-sm leading-7 text-dust"
              />
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <CommandButton onClick={() => setSent(true)}>Execute Request</CommandButton>
              {sent ? <p className="font-mono text-xs uppercase tracking-[0.14em] text-green">request_received: true</p> : null}
            </div>
          </div>
        </CyberWindow>
      </div>
    </section>
  );
}
