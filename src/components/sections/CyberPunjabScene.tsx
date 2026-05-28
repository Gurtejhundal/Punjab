"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { Activity, RadioTower, Waves, Zap } from "lucide-react";
import { CyberWindow } from "@/components/ui/CyberWindow";
import { ElectricPulseLine } from "@/components/ui/ElectricPulseLine";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";

const telemetry = [
  ["electric_grid", "availability signals", Zap],
  ["tube_well", "motor status logic", Waves],
  ["field_nodes", "rural behavior map", RadioTower],
  ["product_layer", "interface response", Activity],
];

export function CyberPunjabScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to("[data-scene-bg]", {
        scale: 1.08,
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 0.9 },
      });
      gsap.to("[data-scene-wire]", {
        xPercent: 8,
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
      });
      gsap.fromTo(
        "[data-telemetry-card]",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 58%" },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[52rem] overflow-hidden border-b border-dust/12">
      <div data-scene-bg className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${assets.home.cyberPunjabBg})` }} aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_40%,rgba(183,255,60,.13),transparent_24rem),linear-gradient(180deg,#070706_0%,rgba(7,7,6,.48)_32%,#070706_100%)]" aria-hidden />
      <div
        className="absolute inset-0 opacity-20 mix-blend-screen"
        style={{ backgroundImage: `url(${assets.home.commandPanelReference})`, backgroundSize: "cover", backgroundPosition: "center" }}
        aria-hidden
      />
      <div data-scene-wire className="pointer-events-none absolute left-0 right-0 top-24 h-44 opacity-70" aria-hidden>
        <ElectricPulseLine className="h-full w-full" />
      </div>

      <div className="relative mx-auto grid min-h-[52rem] max-w-7xl items-center gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionLabel>[04] CYBER PUNJAB</SectionLabel>
          <h2 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-dust sm:text-6xl">
            Local problems are not small problems.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-dust/75">They are ignored systems waiting to be redesigned.</p>
        </div>
        <CyberWindow title="rural_system_map" eyebrow="scene telemetry" status="prototype" className="bg-base/78">
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            {telemetry.map(([label, value, Icon]) => (
              <div key={label as string} data-telemetry-card className="border border-dust/12 bg-base/74 p-4">
                <Icon className="mb-8 h-5 w-5 text-green" />
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">{label as string}</p>
                <p className="mt-2 font-heading text-xl text-dust">{value as string}</p>
              </div>
            ))}
          </div>
        </CyberWindow>
      </div>
    </section>
  );
}
