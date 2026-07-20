"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cloud,
  Code2,
  Container,
  Database,
  Layers3,
  Settings2,
  Smartphone,
} from "lucide-react";
import type { SkillGroup, SkillItem } from "@/data/skills";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { MagneticCard } from "@/components/Effects";

type SkillsProps = {
  id: string;
  groups: SkillGroup[];
};

const levelMeta: Record<
  SkillItem["familiarity"],
  { width: string; color: string; label: string }
> = {
  "Working Daily": {
    width: "100%",
    color: "from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)]",
    label: "Working Daily",
  },
  Comfortable: {
    width: "72%",
    color: "from-[var(--accent)] to-[var(--accent-2)]",
    label: "Comfortable",
  },
  Growing: {
    width: "44%",
    color: "from-[var(--accent-2)] to-[var(--accent)]",
    label: "Growing",
  },
};

const categoryIcons: Record<SkillGroup["category"], React.ReactNode> = {
  Frontend: <Code2 className="size-4" />,
  Backend: <Layers3 className="size-4" />,
  Database: <Database className="size-4" />,
  "DevOps & Cloud": <Container className="size-4" />,
  "Tools & Testing": <Settings2 className="size-4" />,
  Mobile: <Smartphone className="size-4" />,
};

/** Animated skill bar that fills when it enters the viewport */
function SkillBar({ skill }: { skill: SkillItem }) {
  const meta = levelMeta[skill.familiarity];
  const [filled, setFilled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[var(--text-primary)]">
          {skill.name}
        </p>
        <span
          className={`rounded-full border border-[var(--surface-border)] px-2 py-0.5 text-[10px] uppercase tracking-[0.09em] ${
            skill.familiarity === "Working Daily"
              ? "border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]"
              : skill.familiarity === "Comfortable"
                ? "text-[var(--text-muted)]"
                : "text-[var(--text-dim)]"
          }`}
        >
          {meta.label}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${meta.color} transition-all duration-1000 ease-out ${
            filled && skill.familiarity === "Working Daily" ? "animate-gradient-x bg-[length:200%_auto]" : ""
          }`}
          style={{ width: filled ? meta.width : "0%" }}
        />
      </div>
    </div>
  );
}

export function Skills({ id, groups }: SkillsProps) {
  return (
    <section id={id} className="section-pad">
      <div className="section-wrap space-y-10">
        <Reveal>
          <SectionTitle
            eyebrow="Skills"
            title="Tech Stack đang dùng và đang nâng cấp"
            description="Mức độ dưới đây thể hiện mức quen thuộc thực tế — không phô trương, đúng thực lực."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.06}>
              <MagneticCard className="glass h-full rounded-2xl p-5">
                <div className="mb-4 flex items-center gap-2">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-[var(--surface-border)] bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-2)]/20 text-[var(--accent)]">
                    {categoryIcons[group.category]}
                  </span>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                  <span className="ml-auto text-xs text-[var(--text-dim)]">
                    {group.skills.length} skills
                  </span>
                </div>

                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <SkillBar key={skill.name} skill={skill} />
                  ))}
                </div>
              </MagneticCard>
            </Reveal>
          ))}
        </div>

        {/* Legend */}
        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--text-dim)]">
            <span className="font-medium uppercase tracking-widest">Mức độ:</span>
            {Object.entries(levelMeta).map(([key, val]) => (
              <span key={key} className="flex items-center gap-1.5">
                <span
                  className={`inline-block h-1.5 w-8 rounded-full bg-gradient-to-r ${val.color}`}
                />
                {val.label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
