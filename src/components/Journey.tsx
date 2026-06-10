import { Flag, GraduationCap, Rocket } from "lucide-react";
import type { JourneyItem } from "@/data/journey";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { MagneticCard } from "@/components/Effects";

type JourneyProps = {
  id: string;
  items: JourneyItem[];
};

export function Journey({ id, items }: JourneyProps) {
  return (
    <section id={id} className="section-pad">
      <div className="section-wrap space-y-10">
        <Reveal>
          <SectionTitle
            eyebrow="My Journey"
            title="Học, làm, sửa, và tiến lên"
            description="Mỗi mốc là một bước rõ hơn về cách mình xây sản phẩm: từ nền tảng kỹ thuật tới tư duy hệ thống."
          />
        </Reveal>

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-[22px] w-px bg-[linear-gradient(to_bottom,var(--accent),var(--surface-border),transparent)] sm:left-1/2" />

          <div className="space-y-5">
            {items.map((item, index) => (
              <Reveal
                key={`${item.year}-${item.title}`}
                delay={index * 0.04}
                className="relative sm:grid sm:grid-cols-2 sm:gap-8"
              >
                <div
                  className={
                    index % 2 === 0
                      ? "sm:pr-12 sm:text-right"
                      : "sm:col-start-2 sm:pl-12 sm:text-left"
                  }
                >
                  <MagneticCard className="glass ml-12 rounded-2xl p-5 sm:ml-0">
                    <p className="text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                      {item.year}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                    <div
                      className={`mt-4 flex flex-wrap gap-2 ${
                        index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
                      }`}
                    >
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] text-[var(--text-dim)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </MagneticCard>
                </div>

                <div className="absolute top-8 left-2.5 sm:left-1/2 sm:-translate-x-1/2">
                  <div className="flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--accent)] shadow-[0_0_0_6px_var(--page-bg)]">
                    {index === 0 ? (
                      <GraduationCap className="size-4" />
                    ) : index === items.length - 1 ? (
                      <Rocket className="size-4" />
                    ) : (
                      <Flag className="size-4" />
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
