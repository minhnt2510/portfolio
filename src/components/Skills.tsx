import {
  Cloud,
  Code2,
  Container,
  Database,
  FolderGit2,
  Layers3,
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

const levelWidth: Record<SkillItem["familiarity"], string> = {
  "Working Daily": "w-full",
  Comfortable: "w-3/4",
  Growing: "w-1/2",
};

const categoryIcons: Record<SkillGroup["category"], React.ReactNode> = {
  Frontend: <Code2 className="size-4" />,
  Backend: <Layers3 className="size-4" />,
  Database: <Database className="size-4" />,
  DevOps: <Container className="size-4" />,
  "Cloud & Tools": <Cloud className="size-4" />,
  Mobile: <Smartphone className="size-4" />,
};

export function Skills({ id, groups }: SkillsProps) {
  return (
    <section id={id} className="section-pad">
      <div className="section-wrap space-y-10">
        <Reveal>
          <SectionTitle
            eyebrow="Skills"
            title="Tech Stack đang dùng và đang nâng cấp"
            description="Mức độ dưới đây để thể hiện mức quen thuộc thực tế, không phô trương."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.04}>
              <MagneticCard className="glass h-full rounded-2xl p-5">
                <div className="mb-4 flex items-center gap-2">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--accent)]">
                    {categoryIcons[group.category]}
                  </span>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-[var(--text-primary)]">
                          {skill.name}
                        </p>
                        <span className="rounded-full border border-[var(--surface-border)] px-2 py-0.5 text-[10px] uppercase tracking-[0.09em] text-[var(--text-dim)]">
                          {skill.familiarity}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] ${levelWidth[skill.familiarity]}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </MagneticCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
