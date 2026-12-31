
"use client";

import { Mail, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { useRef, useState, type FormEvent } from "react";
import {
  Turnstile,
  type TurnstileInstance,
} from "@marsidev/react-turnstile";

import Reveal from "@/components/Reveal";
import { Container, PageIntro } from "@/components/Section";
import Socials from "@/components/Socials";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { profile, services } from "@/lib/utils";

const empty = {
  firstname: "",
  lastname: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  company_website: "",
};

const fieldClass =
  "h-12 rounded-xl border-input bg-background/60 px-4 text-base placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring";

export default function ContactPage() {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const turnstileRef = useRef<TurnstileInstance | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const set = (key: keyof typeof empty) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const values = {
      firstname: form.firstname.trim().slice(0, 80),
      lastname: form.lastname.trim().slice(0, 80),
      email: form.email.trim().slice(0, 200),
      phone: form.phone.trim().slice(0, 40),
      service: form.service,
      message: form.message.trim().slice(0, 4000),
      company_website: form.company_website.trim().slice(0, 200),
    };

    if (!values.firstname || !values.message) {
      toast.error("Please add your name and a message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!turnstileToken) {
      toast.error("Please complete the verification.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          turnstileToken,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      toast.success("Message sent successfully!");
      setForm(empty);
    } catch (error) {
      console.error("[CONTACT] Submission error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later."
      );
    } finally {
      setSending(false);
      setTurnstileToken(null);
      turnstileRef.current?.reset();
    }
  }

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={
          <>
            Let's work <span className="text-gradient">together</span>
          </>
        }
        description="Whether you have a project in mind, need help with website development, or simply want to connect, feel free to drop a message. I'm always open to new opportunities and collaborations!"
      />

      <section className="pb-24 sm:pb-32">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-14">
          <Reveal>
            <form
              onSubmit={onSubmit}
              noValidate
              className="card-surface relative flex flex-col gap-6 rounded-3xl p-7 sm:p-10"
            >
              {/* Honeypot: hidden from genuine visitors */}
              <div
                aria-hidden="true"
                className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
              >
                <label htmlFor="contact-company-website">
                  Leave this field empty
                </label>

                <input
                  id="contact-company-website"
                  type="text"
                  name="company_website"
                  value={form.company_website}
                  onChange={(event) =>
                    set("company_website")(event.target.value)
                  }
                  tabIndex={-1}
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="firstname">First name</Label>
                  <Input
                    id="firstname"
                    name="firstname"
                    autoComplete="given-name"
                    required
                    maxLength={80}
                    value={form.firstname}
                    onChange={(event) =>
                      set("firstname")(event.target.value)
                    }
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="lastname">Last name</Label>
                  <Input
                    id="lastname"
                    name="lastname"
                    autoComplete="family-name"
                    maxLength={80}
                    value={form.lastname}
                    onChange={(event) =>
                      set("lastname")(event.target.value)
                    }
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={200}
                    value={form.email}
                    onChange={(event) =>
                      set("email")(event.target.value)
                    }
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">Phone number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    value={form.phone}
                    onChange={(event) =>
                      set("phone")(event.target.value)
                    }
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="service">Service</Label>
                <Select
                  value={form.service}
                  onValueChange={set("service")}
                >
                  <SelectTrigger id="service" className={fieldClass}>
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>

                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem
                        key={service.num}
                        value={service.title}
                      >
                        {service.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  maxLength={4000}
                  placeholder="Type your message here."
                  value={form.message}
                  onChange={(event) =>
                    set("message")(event.target.value)
                  }
                  className={`${fieldClass} h-44 py-3`}
                />
              </div>

              <div className="flex flex-col gap-2">
                <Turnstile
                  ref={turnstileRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                  options={{
                    action: "contact",
                    theme: "auto",
                  }}
                  onSuccess={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken(null)}
                  onError={() => setTurnstileToken(null)}
                />
              </div>

              <Button
                type="submit"
                variant="brand"
                size="pill"
                disabled={sending || !turnstileToken}
                className="self-start"
              >
                {sending ? "Sending..." : "Send message"} <Send />
              </Button>
            </form>
          </Reveal>

          <Reveal delay={120}>
            <ul className="flex flex-col gap-5">
              <li>
                <a
                  href={profile.phoneHref}
                  className="card-surface grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-2xl p-6 transition-colors duration-300 hover:border-ring/60"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-electric">
                    <Phone className="size-5" />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">
                      Phone
                    </span>
                    <span className="mt-1 block truncate text-lg font-medium text-foreground">
                      {profile.phone}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="card-surface grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-2xl p-6 transition-colors duration-300 hover:border-ring/60"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-electric">
                    <Mail className="size-5" />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">
                      Email
                    </span>
                    <span className="mt-1 block truncate text-lg font-medium text-foreground">
                      {profile.email}
                    </span>
                  </span>
                </a>
              </li>

              <li className="card-surface rounded-2xl p-6">
                <p className="text-sm text-muted-foreground">
                  Find me online
                </p>
                <Socials className="mt-4" />
              </li>
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
