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
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !lineRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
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
    <section ref={sectionRef} className="relative overflow-hidden border-b border-dust/12 px-4 py-24 sm:px-6 lg:px-8">
      <div className="image-fallback absolute inset-0 opacity-25" style={{ backgroundImage: `url(${assets.home.pipelineBg})` }} aria-hidden />
      <div className="relative mx-auto max-w-7xl">
        <SectionLabel>[03] SYSTEM PIPELINE</SectionLabel>
        <h2 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-dust sm:text-5xl">From field friction to shipped system.</h2>
        <div className="relative mt-16">
          <div className="absolute left-4 right-4 top-6 hidden h-px bg-dust/16 md:block" />
          <div ref={lineRef} className="absolute left-4 right-4 top-6 hidden h-px origin-left scale-x-0 bg-green md:block" />
          <div className="grid gap-4 md:grid-cols-6">
            {pipeline.map((item, index) => (
              <motion.div
                key={item}
                className="relative border border-dust/14 bg-base/82 p-5"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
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
