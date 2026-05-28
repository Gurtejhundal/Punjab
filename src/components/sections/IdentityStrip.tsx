import { ModuleCard } from "@/components/ui/ModuleCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";
import { modules } from "@/lib/copy";

export function IdentityStrip() {
  return (
    <section className="relative overflow-hidden border-b border-dust/12 bg-base px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionLabel>[01] FIELD SIGNAL</SectionLabel>
          <p className="mt-5 max-w-4xl font-heading text-3xl leading-tight text-dust sm:text-5xl">
            I do not build brochure websites. I build systems: interfaces, automation flows, AI workflows, and product prototypes that solve visible problems.
          </p>
        </div>
        <div className="min-h-[28rem] border border-dust/14 bg-cover bg-center shadow-panel-glow" style={{ backgroundImage: `url(${assets.home.identityPortrait})` }} />
      </div>
      <div className="mx-auto mt-10 grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {modules.map((module) => (
          <ModuleCard key={module} label={module} />
        ))}
      </div>
    </section>
  );
}
