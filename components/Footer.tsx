import { Container } from "@/components/Section";
import Socials from "@/components/Socials";
import { profile } from "@/lib/utils";
import Link from "next/link";

const nav = [
  { to: "/services", label: "Services" },
  { to: "/resume", label: "Resume" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-10 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-semibold text-foreground">
            Sarah<span className="text-gradient">.</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {profile.role} · {profile.focus}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
          {nav.map((item) => (
            <Link
              key={item.to}
              href={item.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Socials />
      </Container>
      <Container className="pb-10">
        <p className="text-xs text-muted-foreground">© {profile.name}. All rights reserved.</p>
      </Container>
    </footer>
  );
}