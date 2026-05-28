"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, Cpu, RadioTower, Server, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { CommandButton } from "@/components/ui/CommandButton";
import { ElectricPulseLine } from "@/components/ui/ElectricPulseLine";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";
import { ease } from "@/lib/motion";

const statusCards = [
  { label: "grid signal", value: "field logic", icon: RadioTower, image: assets.home.statusElectricity },
  { label: "automation", value: "ready", icon: Cpu, image: assets.home.statusAutomation },
  { label: "archive", value: "6 systems", icon: Server, image: assets.home.statusArchive },
];

export function HeroCommandCenter() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-hero-bg]", { scale: 1.1 }, { scale: 1, duration: 1.6, ease: "power3.out" });
      gsap.fromTo(
        "[data-command-panel]",
        { opacity: 0, clipPath: "inset(0 0 100% 0)", y: 36 },
        { opacity: 1, clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.1, delay: 0.35, ease: "power3.out" },
      );
      gsap.fromTo(
        "[data-status-card]",
        { opacity: 0, y: 28, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, delay: 0.75, stagger: 0.14, ease: "power3.out" },
      );
      gsap.to("[data-pole-layer]", {
        yPercent: 10,
        xPercent: -3,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.8 },
      });
      gsap.to("[data-wire-layer]", {
        yPercent: -8,
        xPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.8 },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden border-b border-dust/12 pt-28">
      <div
        data-hero-bg
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${assets.home.heroBg})` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_34%,rgba(183,255,60,0.18),transparent_24rem),linear-gradient(90deg,rgba(7,7,6,0.94),rgba(7,7,6,0.48)_46%,rgba(7,7,6,0.86))]" aria-hidden />
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 mix-blend-screen"
        style={{ backgroundImage: `url(${assets.home.radialGlow})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div data-pole-layer className="pointer-events-none absolute left-[5%] top-0 hidden h-full w-24 opacity-55 lg:block" aria-hidden>
        <div className="absolute left-8 top-0 h-full w-2 bg-gradient-to-b from-wire/60 via-black to-black shadow-amber-glow" />
        <div className="absolute left-0 top-[18%] h-1 w-40 rotate-6 bg-wire/55" />
        <div className="absolute left-2 top-[24%] h-1 w-36 -rotate-3 bg-wire/45" />
      </div>
      <div data-wire-layer className="pointer-events-none absolute inset-x-0 top-[18%] h-52 opacity-80" aria-hidden>
        <ElectricPulseLine className="absolute left-0 top-4 h-28 w-full" />
        <svg viewBox="0 0 1400 220" className="absolute inset-0 h-full w-full" fill="none">
          <path d="M-20 64 C230 30 420 86 620 58 C850 26 1050 93 1430 38" stroke="rgba(215,200,163,.24)" strokeWidth="1" />
          <path d="M-30 104 C250 68 420 136 650 94 C900 47 1110 142 1450 76" stroke="rgba(124,124,114,.28)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[0.86fr_1.14fr] lg:px-8">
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
            className="mt-6 max-w-xl text-lg leading-8 text-dust/75"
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
            className="absolute -inset-20 opacity-65 mix-blend-screen"
            style={{ backgroundImage: `url(${assets.home.radialGlow})`, backgroundSize: "cover", backgroundPosition: "center" }}
          />
          <div data-command-panel className="relative overflow-hidden border border-amber/25 bg-base/72 shadow-panel-glow backdrop-blur-sm">
            <div
              className="aspect-[16/9] bg-cover bg-center"
              style={{ backgroundImage: `url(${assets.home.commandPanelReference})` }}
              role="img"
              aria-label="Punjab grid command dashboard reference"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-base/8 to-base/26" aria-hidden />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border border-green/25 bg-base/70 px-4 py-3 backdrop-blur">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-green">secure_connection: active</p>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-amber">uptime 120d</p>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-6 -top-16 hidden w-60 space-y-4 lg:block">
            {statusCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  data-status-card
                  className="relative overflow-hidden border border-dust/18 bg-base/86 shadow-panel-glow backdrop-blur"
                  style={{ marginLeft: index === 1 ? "3rem" : "0" }}
                >
                  <div className="aspect-[16/10] bg-cover bg-center opacity-72" style={{ backgroundImage: `url(${card.image})` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-base via-base/45 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <Icon className="mb-2 h-4 w-4 text-green" />
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">{card.label}</p>
                    <p className="font-heading text-lg text-dust">{card.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:hidden">
            {statusCards.slice(0, 2).map((card) => (
              <div key={card.label} className="h-28 border border-dust/16 bg-cover bg-center" style={{ backgroundImage: `url(${card.image})` }} />
            ))}
          </div>

          <motion.div
            className="absolute -bottom-8 left-8 hidden border border-amber/25 bg-base/80 p-4 shadow-amber-glow backdrop-blur md:block"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Zap className="mb-4 h-5 w-5 text-amber" />
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-dust">automation_queue: armed</p>
          </motion.div>
          <motion.div
            className="absolute right-10 top-8 hidden border border-green/25 bg-base/78 p-4 shadow-green-glow backdrop-blur md:block"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Activity className="mb-4 h-5 w-5 text-green" />
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-dust">electricity_signal: live</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
