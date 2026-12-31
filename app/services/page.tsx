import CallToAction from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { Container, PageIntro } from "@/components/Section";
import { services } from "@/lib/utils";

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title={
          <>
            What I can do <span className="text-gradient">for you</span>
          </>
        }
        description="Designing, building, strategizing and supporting every phase, from the inception of your idea till maintenance after launch."
      />
      <section className="pb-8">
        <Container className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.num} delay={(index % 2) * 90} className="h-full">
              <article className="group card-surface relative h-full overflow-hidden rounded-2xl p-8 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-ring/60 sm:p-10">
                <div
                  aria-hidden
                  className="hairline absolute inset-x-0 top-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <p className="text-gradient inline-block font-display text-5xl font-semibold">
                  {service.num}
                </p>
                <h2 className="mt-6 text-2xl font-semibold text-foreground">{service.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>
      <CallToAction />
    </>
  );
}