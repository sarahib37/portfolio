import type { ReactNode } from "react";

import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-6 lg:px-8", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <Tag
        className={cn(
          "mt-4 font-semibold text-balance text-foreground",
          Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-5xl",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

/** Top-of-page intro used by the inner pages. */
export function PageIntro(props: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
      <Container>
        <SectionHeading as="h1" {...props} />
      </Container>
    </section>
  );
}