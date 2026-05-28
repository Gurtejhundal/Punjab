"use client";

import { motion } from "motion/react";
import { Activity, Cpu, RadioTower, Route, Server, Zap } from "lucide-react";
import { CommandButton } from "@/components/ui/CommandButton";
import { CyberWindow } from "@/components/ui/CyberWindow";
import { ElectricPulseLine } from "@/components/ui/ElectricPulseLine";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";
import { ease } from "@/lib/motion";

const statusCards = [
  { label: "grid signal", value: "field logic", icon: RadioTower, tone: "text-green" },
  { label: "automation", value: "ready", icon: Cpu, tone: "text-amber" },
  { label: "archive", value: "6 systems", icon: Server, tone: "text-dust" },
];

export function HeroCommandCenter() {
  return (
    <section className="relative min-h-screen overflow-hidden border-b border-dust/12 pt-28">
      <motion.div
        aria-hidden
        className="image-fallback absolute inset-0 scale-105 bg-cover bg-center opacity-85"
        style={{ backgroundImage: `url(${assets.home.heroBg})` }}
        initial={{ scale: 1.08, opacity: 0.55 }}
        animate={{ scale: 1, opacity: 0.86 }}
        transition={{ duration: 1.4, ease: ease.out }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_64%_35%,rgba(183,255,60,0.16),transparent_24rem),linear-gradient(90deg,rgba(7,7,6,0.95),rgba(7,7,6,0.58)_45%,rgba(7,7,6,0.88))]" aria-hidden />
      <motion.div
        className="pointer-events-none absolute bottom-16 left-0 right-0 h-28 opacity-70"
        style={{ backgroundImage: `url(${assets.home.wireCutout})`, backgroundSize: "cover", backgroundPosition: "center" }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <div>
          <SectionLabel>[00] COMMAND CENTER</SectionLabel>
          <motion.h1
            className="mt-5 max-w-3xl text-balance font-heading text-5xl font-semibold leading-[0.96] text-dust sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: ease.out, delay: 0.15 }}
          >
            Building AI systems for real-world problems.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-8 text-muted"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.out, delay: 0.28 }}
          >
            Web interfaces, automation tools, and product systems designed with field logic, not template thinking.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.out, delay: 0.42 }}
          >
            <CommandButton href="/projects">Open Project Archive</CommandButton>
            <CommandButton href="/contact" variant="ghost">
              Send Build Request
            </CommandButton>
          </motion.div>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-24 opacity-50 mix-blend-screen"
            style={{ backgroundImage: `url(${assets.home.radialGlow})`, backgroundSize: "cover", backgroundPosition: "center" }}
          />
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.95, ease: ease.out, delay: 0.3 }}
          >
            <CyberWindow title="BijliOS field console" eyebrow="live local_problem_engine" status="active" className="min-h-[32rem]">
              <div className="grid gap-4 p-5 sm:grid-cols-5">
                <div className="sm:col-span-3">
                  <div className="image-fallback relative mb-4 aspect-[4/3] overflow-hidden border border-dust/12" style={{ backgroundImage: `url(${assets.home.commandPanelReference})`, backgroundSize: "cover" }}>
                    <div className="absolute inset-0 bg-base/58" aria-hidden />
                    <ElectricPulseLine className="absolute left-3 right-3 top-10 h-20 opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
                      {["field", "interface", "deploy"].map((item) => (
                        <div key={item} className="border border-dust/14 bg-base/70 p-3">
                          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">{item}</p>
                          <div className="mt-4 h-1 bg-green/70" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {["Punjab", "AI", "Systems"].map((item, index) => (
                      <div key={item} className="border border-dust/12 bg-surface/74 p-3">
                        <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">node_0{index + 1}</p>
                        <p className="mt-2 font-heading text-lg text-dust">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3 sm:col-span-2">
                  {statusCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                      <motion.div
                        key={card.label}
                        className="border border-dust/14 bg-base/65 p-4"
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.55, delay: 0.62 + index * 0.14, ease: ease.out }}
                      >
                        <Icon className={`mb-7 h-5 w-5 ${card.tone}`} />
                        <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">{card.label}</p>
                        <p className="mt-1 font-heading text-xl text-dust">{card.value}</p>
                      </motion.div>
                    );
                  })}
                  <div className="border border-amber/22 bg-amber/8 p-4">
                    <Route className="mb-5 h-5 w-5 text-amber" />
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-amber">route: field to product</p>
                  </div>
                </div>
              </div>
            </CyberWindow>
          </motion.div>
          <motion.div
            className="absolute right-3 -top-24 hidden border border-green/25 bg-base/78 p-4 shadow-green-glow backdrop-blur md:block"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Activity className="mb-4 h-5 w-5 text-green" />
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-dust">electricity_signal: live</p>
          </motion.div>
          <motion.div
            className="absolute -bottom-8 left-8 hidden border border-amber/25 bg-base/80 p-4 shadow-amber-glow backdrop-blur md:block"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Zap className="mb-4 h-5 w-5 text-amber" />
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-dust">automation_queue: armed</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
