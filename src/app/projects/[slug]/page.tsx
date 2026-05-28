import { notFound } from "next/navigation";
import { CommandButton } from "@/components/ui/CommandButton";
import { CyberWindow } from "@/components/ui/CyberWindow";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TerminalBox } from "@/components/ui/TerminalBox";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-base pt-28">
      <section className="border-b border-dust/12 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <SectionLabel>[case log] engineering report</SectionLabel>
            <h1 className="mt-5 font-heading text-5xl text-dust sm:text-7xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{project.systemIdea}</p>
          </div>
          <CyberWindow title="case_metadata" status={project.status === "shipped" ? "active" : "prototype"}>
            <div className="grid gap-3 p-5 font-mono text-xs uppercase tracking-[0.14em] text-dust">
              <p>Project: {project.title}</p>
              <p>Status: {project.status}</p>
              <p>Type: {project.type}</p>
              <p>Role: product + interface + build</p>
              <p>Stack: {project.stack.join(", ")}</p>
            </div>
          </CyberWindow>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <CyberWindow title="problem_log" status="active">
          <div className="p-5">
            <TerminalBox
              lines={[
                `Observed problem: ${project.problem}`,
                "Who faces it: local users with practical workflow friction",
                "Why it matters: unclear systems waste time and trust",
                "Existing workaround: manual coordination and fragmented tools",
                `Opportunity: ${project.systemIdea}`,
              ]}
            />
          </div>
        </CyberWindow>
        <CyberWindow title="system_design" status="prototype">
          <div className="grid gap-3 p-5">
            {["User flow", "Data flow", "Core modules", "Constraints", "Failure cases"].map((item) => (
              <div key={item} className="border border-dust/12 bg-base/65 p-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-green">{item}</p>
                <p className="mt-3 text-sm leading-6 text-muted">Mapped as a practical build layer for the current {project.status} stage.</p>
              </div>
            ))}
          </div>
        </CyberWindow>
        <CyberWindow title="build_notes" status="standby" className="lg:col-span-2">
          <div className="grid gap-4 p-5 md:grid-cols-4">
            {["What I built", "What I automated", "What I designed", "What I would improve"].map((item) => (
              <div key={item} className="border border-dust/12 bg-base/65 p-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-dust">{item}</p>
                <p className="mt-5 text-sm leading-6 text-muted">Documented honestly according to project maturity. No fake metrics.</p>
              </div>
            ))}
          </div>
        </CyberWindow>
        <div className="lg:col-span-2">
          <CommandButton href="/contact">Discuss a similar build</CommandButton>
        </div>
      </section>
    </main>
  );
}
