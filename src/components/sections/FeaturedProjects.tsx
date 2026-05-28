"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { projects } from "@/lib/projects";

export function FeaturedProjects() {
  const featured = projects.slice(0, 4);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !trackRef.current || window.innerWidth < 1024 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const distance = Math.max(0, track.scrollWidth - section.clientWidth + 96);
      if (!distance) return;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${distance}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden border-b border-dust/12 bg-panel/35 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionLabel>[02] PROJECT ARCHIVE</SectionLabel>
        <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 className="font-heading text-4xl text-dust sm:text-5xl">Project Archive</h2>
            <p className="mt-3 max-w-2xl text-muted">Selected builds, prototypes, and systems.</p>
          </div>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-green">horizontal archive rail</p>
        </div>
      </div>
      <motion.div
        ref={trackRef}
        className="mx-auto mt-12 flex max-w-7xl gap-5 overflow-x-auto pb-4 [scrollbar-color:#B7FF3C_#11110F]"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} compact />
        ))}
      </motion.div>
    </section>
  );
}
