import type { ReactNode } from "react";
import { CalendarDays, House, MapPin, Sparkles } from "lucide-react";
import type { ProfileData } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { MagneticCard } from "@/components/Effects";

type AboutProps = {
  id: string;
  profile: ProfileData;
};

export function About({ id, profile }: AboutProps) {
  return (
    <section id={id} className="section-pad">
      <div className="section-wrap space-y-10">
        <Reveal>
          <SectionTitle
            eyebrow="About Me"
            title="Một hành trình đang đi lên mỗi ngày"
            description="Không chạy theo hình thức CV cứng nhắc. Đây là cách mình kể câu chuyện học tập, làm project và phát triển năng lực thật."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <MagneticCard className="glass h-full rounded-3xl p-6 md:p-8">
              <div className="space-y-4 text-[var(--text-muted)]">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed md:text-lg">
                  {paragraph}
                </p>
              ))}
              </div>
            </MagneticCard>
          </Reveal>

          <Reveal delay={0.05} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <InfoCard
              icon={<CalendarDays className="size-4" />}
              label="Ngày sinh"
              value={profile.birthDate}
            />
            <InfoCard
              icon={<House className="size-4" />}
              label="Quê quán"
              value={profile.hometown}
            />
            <InfoCard
              icon={<MapPin className="size-4" />}
              label="Hiện sống tại"
              value={profile.currentCity}
            />
            <InfoCard
              icon={<Sparkles className="size-4" />}
              label="Định hướng"
              value={profile.focus}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <MagneticCard className="glass h-full rounded-2xl p-5">
      <div className="inline-flex size-9 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--accent)]">
        {icon}
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[var(--text-dim)]">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{value}</p>
    </MagneticCard>
  );
}
