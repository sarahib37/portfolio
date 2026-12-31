import { ExternalLink, Github, Play } from "lucide-react";

import CallToAction from "@/components/CTA";
import DemoVideo from "@/components/DemoVideo";
import Reveal from "@/components/Reveal";
import { Container, PageIntro } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { categoryLabels, projectFilters, projects, type ProjectCategory, cn } from "@/lib/utils";
import Link from "next/link";

function isCategory(value: string | undefined): value is ProjectCategory {
  return value !== undefined && value in categoryLabels;
}

interface WorkPageProps {
  searchParams: Promise<{
    category?: string | string[];
  }>;
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const params = await searchParams;
  const category =
    typeof params.category === "string" ? params.category : undefined;

  const active: ProjectCategory | "all" = isCategory(category) ? category : "all";
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <PageIntro
        eyebrow="Work"
        title={
          <>
            My <span className="text-gradient">projects</span>
          </>
        }
        description="A collection of projects showcasing my experience in web development, software engineering, and machine learning."
      />

      <section className="pb-8">
        <Container>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2.5">
            {projectFilters.map((filter) => {
              const selected = filter.value === active;
              const href =
              filter.value === "all"
                ? "/work"
                : `/work?category=${encodeURIComponent(filter.value)}`;
              return (
                <Link
                  key={filter.value}
                  href={href}
                  scroll={false}
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300",
                    selected
                      ? "bg-button border-transparent text-primary-foreground shadow-glow"
                      : "border-border bg-card/60 text-muted-foreground hover:border-ring hover:bg-accent hover:text-foreground",
                  )}
                >
                  {filter.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-16 flex flex-col gap-24 sm:mt-20 sm:gap-32">
            {visible.map((project, index) => (
              <Reveal key={project.title}>
                <article className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={cn("relative lg:sticky lg:top-28", index % 2 === 1 && "lg:order-2")}>
                    <div
                      aria-hidden
                      className="bg-brand absolute -inset-4 rounded-[2rem] opacity-15 blur-3xl"
                    />
                    <div className="group relative overflow-hidden rounded-2xl border border-border bg-muted shadow-glow">
                      <img
                        src={project.image}
                        alt={`${project.title} project screenshot`}
                        width={1366}
                        height={768}
                        {...(index === 0
                          ? { fetchPriority: "high" as const }
                          : { loading: "lazy" as const })}
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                      {project.demo ? (
                        <DemoVideo title={project.title} url={project.demo} poster={project.image}>
                          <button
                            type="button"
                            aria-label={`Play ${project.title} demo video`}
                            className="absolute inset-0 flex items-center justify-center bg-background/25 transition-colors duration-300 hover:bg-background/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                          >
                            <span className="bg-button flex size-16 items-center justify-center rounded-full text-primary-foreground shadow-glow transition-transform duration-300 group-hover:scale-105">
                              <Play className="size-6 translate-x-0.5 fill-current" />
                            </span>
                          </button>
                        </DemoVideo>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <p className="flex items-center gap-3">
                      <span className="text-gradient font-display text-3xl font-semibold">
                        {project.num}
                      </span>
                      <span aria-hidden className="h-px w-8 bg-border" />
                      <span className="eyebrow">{categoryLabels[project.category]}</span>
                    </p>
                    <h2 className="mt-5 text-3xl font-semibold text-foreground sm:text-4xl">
                      {project.title}
                    </h2>
                    <p className="mt-5 leading-relaxed text-muted-foreground">{project.summary}</p>
                    <div className="mt-6 rounded-2xl border border-border bg-card/60 p-5">
                      <p className="eyebrow">Value delivered</p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground">{project.impact}</p>
                      {project.metric ? (
                        <div className="mt-4 border-t border-border pt-4">
                          <p className="flex items-baseline gap-3">
                            <span className="text-gradient font-display text-3xl font-semibold">{project.metric.value}</span>
                            <span className="text-sm font-medium text-foreground">{project.metric.label}</span>
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{project.metric.context}</p>
                        </div>
                      ) : null}
                    </div>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-xs text-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <details className="mt-5 text-sm text-muted-foreground">
                      <summary className="w-fit cursor-pointer rounded-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring">Technical details</summary>
                      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
                        {project.description.map((line) => <li key={line}>{line}</li>)}
                      </ul>
                      <p className="mt-4 font-mono text-xs leading-relaxed">{project.stack.join(" · ")}</p>
                    </details>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Button asChild variant="brand" size="pill">
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          Live project <ExternalLink />
                        </a>
                      </Button>
                      {project.demo ? (
                        <DemoVideo title={project.title} url={project.demo} poster={project.image}>
                          <Button type="button" variant="soft" size="pill">
                            <Play /> Watch demo
                          </Button>
                        </DemoVideo>
                      ) : null}
                      <Button asChild variant="soft" size="pill">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github /> GitHub
                        </a>
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CallToAction />
    </>
  );
}
