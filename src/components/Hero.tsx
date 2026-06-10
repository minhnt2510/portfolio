import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CircleUserRound, FolderGit2, Link2, Mail } from "lucide-react";
import type { ProfileData } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

type HeroProps = {
  id: string;
  profile: ProfileData;
};

export function Hero({ id, profile }: HeroProps) {
  return (
    <section id={id} className="section-pad pt-28 md:pt-36">
      <div className="section-wrap grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="space-y-8">
          <div className="space-y-5">
            <p className="inline-flex rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.17em] text-[var(--text-muted)]">
              All About Me
            </p>
            <h1 className="font-display text-4xl leading-[1.05] font-bold md:text-6xl">
              <span className="block text-[var(--text-primary)]">{profile.name}</span>
              <span className="mt-2 block bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)] bg-clip-text text-transparent">
                Building Digital Stories
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg">
              {profile.tagline}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-dim)] md:text-base">
              {profile.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2"
            >
              Xem Projects <ArrowUpRight className="size-4" />
            </a>
            <a href="#contact" className="btn-secondary inline-flex items-center gap-2">
              Liên hệ <Mail className="size-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              GitHub <FolderGit2 className="size-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              LinkedIn <Link2 className="size-4" />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {profile.quickStats.map((item) => (
              <div key={item.label} className="glass rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.13em] text-[var(--text-dim)]">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-7 -z-10 rounded-[2.4rem] bg-gradient-to-br from-blue-400/35 via-transparent to-cyan-300/35 blur-3xl dark:from-indigo-500/40 dark:to-cyan-400/40" />
            <div className="glass overflow-hidden rounded-[2.2rem] p-4 md:p-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-[var(--surface-border)] bg-[radial-gradient(circle_at_top,_rgba(124,156,255,0.28),_transparent_58%),linear-gradient(180deg,_rgba(255,255,255,0.1),_rgba(255,255,255,0.02))]">
                {profile.avatar ? (
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
                    <CircleUserRound className="size-14 text-[var(--accent)]" />
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        Khu vực ảnh cá nhân
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-dim)]">
                        Thêm ảnh tại <code>/public/images</code> và cập nhật
                        <code> profile.avatar</code>.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
