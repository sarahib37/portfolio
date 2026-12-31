import { ArrowRight, Download } from "lucide-react"
import CallToAction from "@/components/CTA"
import ProjectCard from "@/components/ProjectCard"
import Reveal from "@/components/Reveal"
import { Container, SectionHeading } from "@/components/Section"
import Socials from "@/components/Socials"
import Stats from "@/components/Stats"
import { Button } from "@/components/ui/button"
import { profile, projects, services, skills } from "@/lib/utils";
import Link from "next/link"

const Home = () => {
  return (
    <>
      <section className="pt-14 pb-20 sm:pt-20 lg:pt-28 lg:pb-28">
        <Container className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <p
              className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 px-4 py-2 text-xs font-medium whitespace-nowrap text-muted-foreground"
              style={{ animationDelay: "60ms" }}
            >
              <span aria-hidden className="size-1.5 rounded-full bg-brand" />
              {profile.role} · {profile.focus}
            </p>
            <h1
              className="animate-fade-up mt-7 text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "140ms" }}
            >
              <span className="block text-2xl font-medium text-muted-foreground sm:text-3xl">
                Hello, I'm
              </span>
              <span className="text-gradient mt-3 block pb-2">{profile.name}</span>
            </h1>
            <p
              className="animate-fade-up mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={{ animationDelay: "220ms" }}
            >
              {profile.intro}
            </p>
            <div
              className="animate-fade-up mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "300ms" }}
            >
              <Button asChild variant="brand" size="pill">
                <Link href="/work">
                  View my work <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="soft" size="pill">
                <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" download>
                  Download CV <Download />
                </a>
              </Button>
              <Socials className="sm:ml-2" />
            </div>
          </div>

          <div
            className="animate-fade-up relative mx-auto w-full max-w-sm lg:max-w-md"
            style={{ animationDelay: "260ms" }}
          >
            <div className="relative aspect-square">
              <div
                aria-hidden
                className="bg-brand absolute inset-6 rounded-full opacity-35 blur-3xl"
              />
              <div
                aria-hidden
                className="animate-slow-spin absolute inset-0 rounded-full border border-dashed border-ring/45"
              />
              <div className="absolute inset-5 overflow-hidden rounded-full border border-border bg-card">
                <div aria-hidden className="bg-brand absolute inset-0 opacity-25" />
                <img
                  src={profile.portraitUrl}
                  alt="Portrait of Sarah Igwe-Benson"
                  width={458}
                  height={545}
                  fetchPriority="high"
                  decoding="async"
                  className="relative size-full object-cover object-top pt-6"
                />
              </div>
            </div>
          </div>
        </Container>

        <Container className="mt-20 lg:mt-28">
          <div className="animate-fade-up" style={{ animationDelay: "420ms" }}>
            <Stats />
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects I've built"
              description="A collection of projects showcasing my experience in web development, software engineering, and machine learning."
            />
            <Reveal>
              <Button asChild variant="soft" size="pill">
                <Link href="/work">
                  All projects <ArrowRight />
                </Link>
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <Reveal key={project.title} delay={index * 90} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-card/40 py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Services"
              title="How I can help"
              description="Designing, building, strategizing and supporting every phase, from the inception of your idea till maintenance after launch."
            />
            <Reveal>
              <Button asChild variant="soft" size="pill">
                <Link href="/services">
                  All services <ArrowRight />
                </Link>
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.num} delay={(index % 3) * 80} className="h-full">
                <div className="h-full bg-background p-7 transition-colors duration-500 hover:bg-card sm:p-8">
                  <p className="text-gradient inline-block font-mono text-sm font-medium">
                    {service.num}
                  </p>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-24 sm:pt-32">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <SectionHeading eyebrow="Toolkit" title="Tech I work with" description={skills.description} />
          <Reveal>
            <ul className="flex flex-wrap gap-2.5">
              {skills.technical.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-foreground transition-colors duration-300 hover:border-ring hover:bg-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <CallToAction />
    </>
  )
}

export default Home