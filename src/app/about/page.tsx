import { CommandButton } from "@/components/ui/CommandButton";
import { CyberWindow } from "@/components/ui/CyberWindow";
import { ModuleCard } from "@/components/ui/ModuleCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { assets } from "@/lib/assets";

const capabilities = ["Product Thinking", "AI Workflow", "Web Engineering", "Automation Systems", "Visual Direction", "Field Problem Mapping"];
const timeline = ["AI product building", "Full-stack systems", "Automation assistants", "Real-world problem apps", "Premium interfaces", "Rural-tech experiments"];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-base pt-28">
      <section className="relative overflow-hidden border-b border-dust/12 px-4 py-20 sm:px-6 lg:px-8">
        <div className="image-fallback absolute inset-0 opacity-28" style={{ backgroundImage: `url(${assets.about.industrialBg})` }} aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <SectionLabel>[builder] identity profile</SectionLabel>
            <h1 className="mt-5 font-heading text-5xl text-dust sm:text-7xl">I build systems, not decoration.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              My focus is AI-powered products, web interfaces, automation flows, and practical tools built around real-world friction.
            </p>
          </div>
          <div className="image-fallback aspect-[4/5] border border-dust/14 bg-cover bg-center" style={{ backgroundImage: `url(${assets.about.heroPortrait})` }} />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {capabilities.map((item) => (
            <ModuleCard key={item} label={item} />
          ))}
        </div>
      </section>
      <section className="relative overflow-hidden border-y border-dust/12 px-4 py-20 sm:px-6 lg:px-8">
        <div className="image-fallback absolute inset-0 opacity-22" style={{ backgroundImage: `url(${assets.about.philosophyBg})` }} aria-hidden />
        <div className="relative mx-auto max-w-5xl">
          <p className="font-heading text-3xl leading-tight text-dust sm:text-5xl">
            Most websites are decoration. Most student portfolios are noise. My direction is different: understand the problem, design the system, build the interface, and ship something that feels usable.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <SectionLabel>[timeline] direction</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl text-dust">Next build direction</h2>
        </div>
        <CyberWindow title="builder_timeline" status="prototype">
          <div className="grid gap-3 p-5">
            {timeline.map((item, index) => (
              <div key={item} className="flex items-center gap-4 border border-dust/12 bg-base/60 p-3">
                <span className="font-mono text-xs text-green">0{index + 1}</span>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-dust">{item}</p>
              </div>
            ))}
          </div>
        </CyberWindow>
        <div className="lg:col-start-2">
          <CommandButton href="/projects">Open Project Archive</CommandButton>
        </div>
      </section>
    </main>
  );
}
