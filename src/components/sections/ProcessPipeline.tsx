"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";
import { pipeline } from "@/lib/copy";

export function ProcessPipeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !pathRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const path = pathRef.current;
      if (!path) return;
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.fromTo(
        path,
        { strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            end: "center 45%",
            scrub: 0.8,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-b border-dust/12 px-4 py-28 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-cover bg-center opacity-28" style={{ backgroundImage: `url(${assets.home.pipelineBg})` }} aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-base via-base/80 to-base" aria-hidden />
      <div className="relative mx-auto max-w-7xl">
        <SectionLabel>[03] SYSTEM PIPELINE</SectionLabel>
        <h2 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-dust sm:text-5xl">From field friction to shipped system.</h2>
        <div className="relative mt-16">
          <svg className="absolute left-0 right-0 top-6 hidden h-24 w-full md:block" viewBox="0 0 1200 120" fill="none" aria-hidden>
            <path d="M40 24 C230 90 330 0 505 48 C690 99 808 4 1160 45" stroke="rgba(215,200,163,.18)" strokeWidth="2" />
            <path ref={pathRef} d="M40 24 C230 90 330 0 505 48 C690 99 808 4 1160 45" stroke="#B7FF3C" strokeWidth="2" />
            <circle cx="1160" cy="45" r="5" fill="#B7FF3C" className="animate-pulse" />
          </svg>
          <div className="grid gap-4 md:grid-cols-6">
            {pipeline.map((item, index) => (
              <motion.div
                key={item}
                className="relative border border-dust/14 bg-base/82 p-5"
                whileHover={{ y: -4, borderColor: "rgba(183,255,60,.35)" }}
                transition={{ delay: index * 0.03, duration: 0.25 }}
              >
                <span className="mb-8 flex h-12 w-12 items-center justify-center border border-green/25 bg-green/10 font-mono text-xs text-green">
                  0{index + 1}
                </span>
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-dust">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
