import { ArrowUpRight } from "lucide-react";

import { categoryLabels, type Project } from "@/lib/utils";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href="/work"
      className="group card-surface flex h-full flex-col overflow-hidden rounded-2xl transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-ring/60"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
        <img
          src={project.image}
          alt={`${project.title} project screenshot`}
          width={1366}
          height={768}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="eyebrow">{categoryLabels[project.category]}</p>
        <h3 className="mt-3 flex items-center justify-between gap-3 text-xl font-semibold text-foreground">
          <span className="min-w-0 truncate">{project.title}</span>
          <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-electric" />
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          {project.metric ? (
            <p className="mt-4 text-sm font-medium text-foreground">
              <span className="text-gradient font-display text-xl font-semibold">{project.metric.value}</span>
              {" "}{project.metric.label}
            </p>
          ) : null}
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-xs text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
