"use client"

import { useEffect, useState } from "react";
import { CountUp } from "./CountUp";
import { profile, projects, skills, yearsOfExperience } from "@/lib/utils";

export default function Stats() {
  const [commits, setCommits] = useState<number>(profile.fallbackCommits);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.github.com/search/commits?q=author:${profile.githubUser}&per_page=1`,
      { headers: { Accept: "application/vnd.github+json" }, signal: controller.signal },
    )
      .then((res) => (res.ok ? (res.json() as Promise<{ total_count?: unknown }>) : null))
      .then((data) => {
        if (data && typeof data.total_count === "number" && data.total_count > 0) {
          setCommits(data.total_count);
        }
      })
      .catch(() => {
        // Keep the last known count when GitHub can't be reached.
      });
    return () => controller.abort();
  }, []);

  const stats = [
    { value: yearsOfExperience(), suffix: "+", label: "Years of experience" },
    { value: projects.length, suffix: "", label: "Projects completed" },
    { value: skills.technical.length, suffix: "", label: "Technologies mastered" },
    { value: commits, suffix: "", label: "Code commits" },
  ];

  return (
    <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="card-surface rounded-2xl p-6 sm:p-7">
          <dd className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            <CountUp value={stat.value} suffix={stat.suffix} />
          </dd>
          <dt className="mt-3 text-sm text-muted-foreground">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}
