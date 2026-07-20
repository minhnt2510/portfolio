import { ArrowUpRight, CodeXml, ExternalLink, Rocket, Star, Users } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { MagneticCard } from "@/components/Effects";

type ProjectsProps = {
  id: string;
  items: ProjectItem[];
};

const typeBadge: Record<
  ProjectItem["type"],
  { label: string; className: string }
> = {
  Team: {
    label: "Team",
    className:
      "bg-violet-500/15 text-violet-400 border-violet-500/20",
  },
  Personal: {
    label: "Personal",
    className:
      "bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/20",
  },
  Academic: {
    label: "Academic",
    className:
      "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  },
};

export function Projects({ id, items }: ProjectsProps) {
  const featured = items.filter((p) => p.featured);
  const rest = items.filter((p) => !p.featured);

  return (
    <section id={id} className="section-pad">
      <div className="section-wrap space-y-10">
        <Reveal>
          <SectionTitle
            eyebrow="Projects"
            title="Những sản phẩm mình đã tự tay triển khai"
            description="Mỗi project là một bước học qua thực chiến: viết code, fix lỗi, tối ưu giao diện và cải thiện cấu trúc."
          />
        </Reveal>

        {/* Featured grid */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* Rest */}
        {rest.length > 0 && (
          <>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-dim)]">
                Các project khác
              </p>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {rest.map((project, index) => (
                <Reveal key={project.name} delay={index * 0.05}>
                  <ProjectCard project={project} compact />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

const iconGradients: Record<ProjectItem["type"], string> = {
  Team: "from-violet-500 to-purple-500",
  Personal: "from-[var(--accent)] to-[var(--accent-2)]",
  Academic: "from-emerald-400 to-teal-400",
};

function ProjectCard({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const badge = typeBadge[project.type];

  return (
    <MagneticCard
      className={`group relative flex h-full flex-col glass rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_54px_-32px_rgba(91,130,255,0.7)] ${
        project.featured ? "ring-1 ring-[var(--accent)]/15 p-6" : "p-5"
      }`}
    >
      {/* Animated border glow on hover */}
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--accent)]/20 via-transparent to-[var(--accent-2)]/20 blur-sm" />
      </div>

      {/* Header row */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className={`inline-flex size-9 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-gradient-to-br ${iconGradients[project.type]} text-white shadow-lg`}>
          <CodeXml className="size-4" />
        </span>
        <div className="flex items-center gap-2">
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[var(--accent)]/15 to-[var(--accent-2)]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
              <Star className="size-3" /> Featured
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${badge.className}`}
          >
            {project.type === "Team" && <Users className="size-3" />}
            {badge.label}
          </span>
          <span className="text-xs text-[var(--text-dim)]">{project.year}</span>
        </div>
      </div>

      {/* Title & description */}
      <h3
        className={`font-semibold text-[var(--text-primary)] ${compact ? "text-base" : "text-xl"}`}
      >
        {project.name}
      </h3>
      {!compact && (
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
          {project.description}
        </p>
      )}
      {compact && (
        <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-3">
          {project.description}
        </p>
      )}

      {/* Tech tags */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] text-[var(--text-dim)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-5 flex flex-wrap gap-2">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary inline-flex items-center gap-2 text-sm"
        >
          GitHub <ExternalLink className="size-4" />
        </a>
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex items-center gap-2 text-sm"
          >
            Live Demo <ArrowUpRight className="size-4" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-[var(--surface-border)] px-3 py-1.5 text-xs text-[var(--text-dim)]">
            <Rocket className="size-3" /> In Progress
          </span>
        )}
      </div>
    </MagneticCard>
  );
}
