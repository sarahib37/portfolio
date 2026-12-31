import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { Container } from "./Section";
import { Button } from "./ui/button";
import { about, profile } from "@/lib/utils";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center sm:px-16 sm:py-20">
            <div aria-hidden className="absolute inset-0 bg-aurora opacity-90" />
            <div aria-hidden className="hairline absolute inset-x-0 top-0" />
            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow">Let's work together</p>
              <h2 className="mt-4 text-3xl font-semibold text-balance text-foreground sm:text-4xl lg:text-5xl">
                {about.closing}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Whether you have a project in mind, need help with website development, or simply
                want to connect, feel free to drop a message.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button asChild variant="brand" size="pill">
                  <Link href="/contact">
                    Start a conversation <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="soft" size="pill">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}