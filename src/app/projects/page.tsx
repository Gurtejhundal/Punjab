"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { CommandButton } from "@/components/ui/CommandButton";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";
import { projects } from "@/lib/projects";

const filters = ["all", "web", "ai", "automation", "concept", "prototype", "shipped", "research"];

export default function ProjectsPage() {
  const [active, setActive] = useState("all");
  const visibleProjects = useMemo(
    () => (active === "all" ? projects : projects.filter((project) => project.category.includes(active) || project.status === active)),
    [active],
  );

  return (
    <main className="min-h-screen bg-base pt-28">
      <section className="relative overflow-hidden border-b border-dust/12 px-4 py-20 sm:px-6 lg:px-8">
        <div className="image-fallback absolute inset-0 opacity-28" style={{ backgroundImage: `url(${assets.projects.archiveBg})` }} aria-hidden />
        <div className="relative mx-auto max-w-7xl">
          <SectionLabel>[archive] project system</SectionLabel>
          <h1 className="mt-5 font-heading text-5xl text-dust sm:text-7xl">Project Archive</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            A collection of product systems, interfaces, and automation experiments built around real use-cases.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={`border px-3 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] transition ${
                  active === filter ? "border-green/45 bg-green/12 text-green" : "border-dust/14 text-muted hover:border-amber/40 hover:text-amber"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <motion.div layout className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <motion.div key={project.slug} layout>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
        <div className="mx-auto mt-16 flex max-w-7xl flex-col items-start justify-between gap-4 border border-dust/14 bg-panel/65 p-6 md:flex-row md:items-center">
          <p className="font-heading text-2xl text-dust">Have a real problem that deserves more than a template?</p>
          <CommandButton href="/contact">Open Contact Terminal</CommandButton>
        </div>
      </section>
    </main>
  );
}
