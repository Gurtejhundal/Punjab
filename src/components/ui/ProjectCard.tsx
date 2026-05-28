import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className={cn("group border border-dust/14 bg-panel/72 transition duration-300 hover:-translate-y-1 hover:border-green/35", compact ? "min-w-[82vw] md:min-w-[34rem]" : "")}>
      <div
        className="relative aspect-[16/9] overflow-hidden border-b border-dust/12 bg-cover bg-center"
        style={{ backgroundImage: `url(${project.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/10 to-transparent opacity-80" aria-hidden />
        <StatusBadge status={project.status} className="absolute left-4 top-4" />
      </div>
      <div className="p-5">
        <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">{project.type}</p>
        <h3 className="font-heading text-2xl text-dust">{project.title}</h3>
        <p className="mt-4 text-sm leading-6 text-muted">{project.problem}</p>
        <p className="mt-3 border-l border-amber/45 pl-3 text-sm leading-6 text-dust">{project.systemIdea}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="border border-dust/12 px-2 py-1 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted">
              {item}
            </span>
          ))}
        </div>
        <Link href={`/projects/${project.slug}`} className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-green">
          View Case Log <ArrowUpRight className="h-4 w-4" />
        </Link>
        <p className="mt-4 opacity-0 transition group-hover:opacity-100 font-mono text-[0.68rem] text-amber">
          open_case_log --project &quot;{project.slug}&quot;
        </p>
      </div>
    </article>
  );
}
