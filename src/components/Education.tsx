import { GraduationCap, NotebookPen } from "lucide-react";
import type { ProfileData } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { MagneticCard } from "@/components/Effects";

type EducationProps = {
  id: string;
  profile: ProfileData;
};

export function Education({ id, profile }: EducationProps) {
  return (
    <section id={id} className="section-pad">
      <div className="section-wrap space-y-10">
        <Reveal>
          <SectionTitle
            eyebrow="Education"
            title="Nền tảng học thuật"
            description="Giai đoạn đại học là thời gian mình xây nền kỹ thuật và chuyển hóa kiến thức thành project thực tế."
          />
        </Reveal>

        <Reveal>
          <MagneticCard className="glass rounded-3xl p-6 md:p-8">
            <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
            <div className="inline-flex size-14 items-center justify-center rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--accent)]">
              <GraduationCap className="size-7" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[var(--text-primary)]">
                {profile.university}
              </h3>
              <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] px-3 py-1 text-xs tracking-[0.12em] text-[var(--text-dim)] uppercase">
                <NotebookPen className="size-3" /> {profile.studyPeriod}
              </p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)]">
                Chương trình học tập trung vào kiến thức CNTT và phát triển phần mềm,
                đồng thời mình chủ động mở rộng qua các dự án cá nhân web/app để tăng
                năng lực triển khai thực tế.
              </p>
              </div>
            </div>
          </MagneticCard>
        </Reveal>
      </div>
    </section>
  );
}
