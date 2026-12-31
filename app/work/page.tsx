
import { ExternalLink, Github, Play } from "lucide-react";
import CallToAction from "@/components/CTA";
import DemoVideo from "@/components/DemoVideo";
import Reveal from "@/components/Reveal";
import { Container, PageIntro } from "@/components/Section";
import { Button } from "@/components/ui/button";
import {
  categoryLabels,
  projectFilters,
  projects,
  cn,
  type ProjectCategory,
} from "@/lib/utils";
import Link from "next/link";

interface WorkPageProps {
  searchParams: Promise<{
    category?: string;
  }>;
}

function isCategory(value: string | undefined): value is ProjectCategory {
  return value !== undefined && value in categoryLabels;
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const { category } = await searchParams;

  const active: ProjectCategory | "all" = isCategory(category)
    ? category
    : "all";

  const visible =
    active === "all"
      ? projects
      : projects.filter((project) => project.category === active);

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
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2.5"
          >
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
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300",
                    selected
                      ? "bg-button border-transparent text-primary-foreground shadow-glow"
                      : "border-border bg-card/60 text-muted-foreground hover:border-ring hover:bg-accent hover:text-foreground"
                  )}
                >
                  {filter.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-16 flex flex-col gap-24 sm:mt-20 sm:gap-32">
            {visible.map((project, index) => {
              const descriptions = Array.isArray(project.description)
                ? project.description
                : [project.description];

              return (
                <Reveal key={project.title}>
                  <article className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                    <div
                      className={cn(
                        "relative lg:sticky lg:top-28",
                        index % 2 === 1 && "lg:order-2"
                      )}
                    >
                      <div
                        aria-hidden="true"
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
                          <DemoVideo
                            title={project.title}
                            url={project.demo}
                            poster={project.image}
                          >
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
                        <span
                          aria-hidden="true"
                          className="h-px w-8 bg-border"
                        />
                        <span className="eyebrow">
                          {categoryLabels[project.category]}
                        </span>
                      </p>

                      <h2 className="mt-5 text-3xl font-semibold text-foreground sm:text-4xl">
                        {project.title}
                      </h2>

                      <ul className="mt-6 flex flex-col gap-3.5">
                        {descriptions.map((line, lineIndex) => (
                          <li
                            key={`${project.title}-description-${lineIndex}`}
                            className="relative pl-6 leading-relaxed text-muted-foreground before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-primary"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-8 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <li
                            key={tech.name}
                            className="rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-xs text-foreground"
                          >
                            {tech.name}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-9 flex flex-wrap gap-3">
                        <Button asChild variant="brand" size="pill">
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Live project <ExternalLink />
                          </a>
                        </Button>

                        {project.demo ? (
                          <DemoVideo
                            title={project.title}
                            url={project.demo}
                            poster={project.image}
                          >
                            <Button type="button" variant="soft" size="pill">
                              <Play /> Watch demo
                            </Button>
                          </DemoVideo>
                        ) : null}

                        <Button asChild variant="soft" size="pill">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github /> GitHub
                          </a>
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}