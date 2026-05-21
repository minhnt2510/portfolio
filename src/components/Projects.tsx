import { ArrowUpRight, CodeXml, ExternalLink, Rocket } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";

type ProjectsProps = {
  id: string;
  items: ProjectItem[];
};

export function Projects({ id, items }: ProjectsProps) {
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

        <div className="grid gap-5 md:grid-cols-2">
          {items.map((project, index) => (
            <Reveal
              key={project.name}
              delay={index * 0.05}
              className="group glass rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-32px_rgba(91,130,255,0.8)]"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--accent)]">
                  <CodeXml className="size-4" />
                </span>
                <p className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.13em] text-[var(--text-dim)]">
                  Built by Minh <Rocket className="size-3" />
                </p>
              </div>

              <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                {project.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] text-[var(--text-dim)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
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
                    Demo <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-dashed border-[var(--surface-border)] px-3 py-1.5 text-xs text-[var(--text-dim)]">
                    Demo sẽ cập nhật sau
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
