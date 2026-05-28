"use client";

import { motion } from "motion/react";
import { CyberWindow } from "@/components/ui/CyberWindow";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";

export function CyberPunjabScene() {
  return (
    <section className="relative min-h-[44rem] overflow-hidden border-b border-dust/12">
      <div className="image-fallback absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${assets.home.cyberPunjabBg})` }} aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-base via-base/38 to-base" aria-hidden />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-40 bg-cover bg-bottom opacity-70"
        style={{ backgroundImage: `url(${assets.home.wheatForeground})` }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <div className="relative mx-auto grid min-h-[44rem] max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionLabel>[04] CYBER PUNJAB</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-dust sm:text-6xl">
            Local problems are not small problems.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">They are ignored systems waiting to be redesigned.</p>
        </div>
        <CyberWindow title="rural_system_map" eyebrow="scene telemetry" status="prototype">
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            {[
              ["electric_grid", "availability signals"],
              ["tube_well", "motor status logic"],
              ["local_user", "real behavior map"],
              ["product_layer", "interface response"],
            ].map(([label, value]) => (
              <div key={label} className="border border-dust/12 bg-base/70 p-4">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">{label}</p>
                <p className="mt-8 font-heading text-xl text-dust">{value}</p>
              </div>
            ))}
          </div>
        </CyberWindow>
      </div>
    </section>
  );
}
