import { Download } from "lucide-react";
import CallToAction from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { Container, PageIntro } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { about, education, experience, profile, skills } from "@/lib/utils";
import type { ReactNode } from "react";

const sections = [
  { id: "about", label: "About me" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
] as const;

function Block({
  id,
  heading,
  intro,
  children,
}: {
  id: string;
  heading: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <Reveal>
        <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{heading}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{intro}</p>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <>
      <PageIntro
        eyebrow="Resume"
        title={
          <>
            Why <span className="text-gradient">hire me?</span>
          </>
        }
        description={about.paragraphs[0]}
      />

      <section className="pb-8">
        <Container className="grid gap-14 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Resume sections" className="flex flex-wrap gap-2 lg:flex-col">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:border-ring hover:bg-accent hover:text-foreground lg:rounded-xl lg:px-5 lg:py-3"
                >
                  {section.label}
                </a>
              ))}
            </nav>
            <Button asChild variant="brand" size="pill" className="mt-6 w-full sm:w-auto lg:w-full">
              <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" download>
                Download CV <Download />
              </a>
            </Button>
          </aside>

          <div className="flex flex-col gap-24 sm:gap-28">
            <Block id="about" heading={about.title} intro={about.lead}>
              <Reveal>
                <div className="flex max-w-3xl flex-col gap-5 leading-relaxed text-muted-foreground">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                  <p className="text-lg font-semibold text-foreground">{about.closing}</p>
                </div>
              </Reveal>
            </Block>

            <Block id="experience" heading={experience.title} intro={experience.description}>
              <ol className="relative flex flex-col gap-6 border-l border-border pl-8">
                {experience.items.map((item, index) => (
                  <li key={item.company} className="relative">
                    <span
                      aria-hidden
                      className="bg-brand absolute top-8 -left-[2.3rem] size-2.5 rounded-full ring-4 ring-background"
                    />
                    <Reveal delay={index * 90}>
                      <article className="card-surface rounded-2xl p-7 sm:p-8">
                        <p className="eyebrow">{item.duration}</p>
                        <h3 className="mt-3 text-xl font-semibold text-foreground">
                          {item.position}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-electric">{item.company}</p>
                        <p className="mt-4 leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="education" heading={education.title} intro={education.description}>
              <ul className="grid gap-5 sm:grid-cols-2">
                {education.items.map((item, index) => (
                  <li key={item.course}>
                    <Reveal delay={(index % 2) * 90} className="h-full">
                      <article className="card-surface h-full rounded-2xl p-7">
                        <p className="eyebrow">{item.duration}</p>
                        <h3 className="mt-3 text-lg font-semibold text-foreground">{item.course}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{item.institution}</p>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="skills" heading={skills.title} intro={skills.description}>
              <Reveal>
                <h3 className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  Technical
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {skills.technical.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-foreground transition-colors duration-300 hover:border-ring hover:bg-accent"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-12 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  Soft skills
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {skills.soft.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-foreground transition-colors duration-300 hover:border-ring hover:bg-accent"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Block>
          </div>
        </Container>
      </section>
      <CallToAction />
    </>
  );
}