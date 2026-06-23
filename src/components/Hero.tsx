"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, CircleUserRound, FolderGit2, Link2, Mail } from "lucide-react";
import type { ProfileData } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

type HeroProps = {
  id: string;
  profile: ProfileData;
};

const ROLES = [
  "Full-Stack Developer",
  "ReactJS / Node.js",
  "TypeScript Enthusiast",
  "UI / API Builder",
];

function TypingRole() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) {
      const t = setTimeout(() => setPause(false), 1400);
      return () => clearTimeout(t);
    }

    const current = ROLES[roleIdx];

    if (!deleting && displayed === current) {
      setPause(true);
      setDeleting(true);
      return;
    }

    if (deleting && displayed === "") {
      setDeleting(false);
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
      return;
    }

    const speed = deleting ? 38 : 68;
    const t = setTimeout(() => {
      setDisplayed((prev) =>
        deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1),
      );
    }, speed);
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIdx, pause]);

  return (
    <span className="inline-block min-w-[2ch]">
      {displayed}
      <span className="animate-pulse text-[var(--accent-2)]">|</span>
    </span>
  );
}

const DEV_JOKES = [
  "console.log('it works') // don't ask why",
  "It works. Don't touch it.",
  "Ship first, fix later... maybe.",
  "99 bugs in the code, 99 bugs…",
  "Works on my machine ¯\\_(ツ)_/¯",
  "npm run fix-everything",
  "I make things work (most of the time).",
  "Still debugging…",
];

function DevStatusLine() {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "pause" | "erasing">("typing");

  useEffect(() => {
    const current = DEV_JOKES[idx];

    if (phase === "pause") {
      const t = setTimeout(() => setPhase("erasing"), 1800);
      return () => clearTimeout(t);
    }

    if (phase === "erasing") {
      if (displayed === "") {
        setIdx((i) => (i + 1) % DEV_JOKES.length);
        setPhase("typing");
        return;
      }
      const t = setTimeout(() => setDisplayed((p) => p.slice(0, -1)), 22);
      return () => clearTimeout(t);
    }

    // typing
    if (displayed === current) {
      setPhase("pause");
      return;
    }
    const t = setTimeout(
      () => setDisplayed(current.slice(0, displayed.length + 1)),
      42,
    );
    return () => clearTimeout(t);
  }, [displayed, phase, idx]);

  return (
    <div className="flex items-center gap-2 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-muted)] px-3 py-2 font-mono text-xs">
      <span className="flex gap-1">
        <span className="size-2 rounded-full bg-red-400/70" />
        <span className="size-2 rounded-full bg-yellow-400/70" />
        <span className="size-2 rounded-full bg-green-400/70" />
      </span>
      <span className="text-[var(--text-dim)]">$</span>
      <span className="flex-1 text-[var(--accent-2)]">
        {displayed}
        <span
          className="inline-block w-[2px] h-[0.85em] align-middle bg-[var(--accent-2)] ml-0.5"
          style={{ animation: "pulse 1s step-start infinite" }}
        />
      </span>
    </div>
  );
}

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export function Hero({ id, profile }: HeroProps) {
  return (
    <section id={id} className="section-pad pt-28 md:pt-36">
      <div className="section-wrap grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >

          {/* Name + Typing role */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="font-display text-4xl leading-[1.05] font-bold md:text-6xl">
              <span className="block text-[var(--text-primary)]">{profile.name}</span>
              <span className="mt-2 block bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
                <TypingRole />
              </span>
            </h1>

            {/* Motto — the identity line */}
            <p className="inline-flex items-center gap-2 font-mono text-sm italic text-[var(--text-dim)]">
              <span className="h-px w-5 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]" />
              <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] bg-clip-text text-transparent font-semibold not-italic">
                {profile.motto}
              </span>
            </p>

            {/* Fun terminal status */}
            <DevStatusLine />
          </motion.div>


          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
            <ConfettiButton />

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
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={itemVariants} className="grid gap-3 sm:grid-cols-3">
            {profile.quickStats.map((item) => (
              <div key={item.label} className="glass rounded-2xl p-4 transition hover:scale-[1.02]">
                <p className="text-xs uppercase tracking-[0.13em] text-[var(--text-dim)]">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Avatar card */}
        <Reveal delay={0.15}>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-8 -z-10 rounded-[2.4rem] bg-gradient-to-br from-blue-400/30 via-purple-400/20 to-cyan-300/30 blur-3xl dark:from-indigo-500/40 dark:via-purple-600/20 dark:to-cyan-400/40" />
            <div className="glass overflow-hidden rounded-[2.2rem] p-4 md:p-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-[var(--surface-border)] bg-[radial-gradient(circle_at_top,_rgba(124,156,255,0.28),_transparent_58%),linear-gradient(180deg,_rgba(255,255,255,0.1),_rgba(255,255,255,0.02))]">
                {profile.avatar ? (
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-cover"
                    priority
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

/* ─── Confetti burst button ─── */
type Particle = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
};

const COLORS = [
  "#7b9fff", "#32d5ff", "#ff6b9d", "#ffd166", "#06ffa5",
  "#c77dff", "#ff9f1c", "#2ec4b6", "#e63946",
];

function ConfettiButton() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const [popping, setPopping] = useState(false);

  const spawnParticles = (originX: number, originY: number) => {
    const newParticles: Particle[] = Array.from({ length: 54 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 54 + (Math.random() - 0.5) * 0.5;
      const speed = 3.5 + Math.random() * 6;
      return {
        id: Date.now() + i,
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 4 + Math.random() * 6,
        life: 1,
      };
    });
    particlesRef.current = newParticles;
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesRef.current = particlesRef.current
      .map((p) => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vy: p.vy + 0.2,
        vx: p.vx * 0.97,
        life: p.life - 0.02,
      }))
      .filter((p) => p.life > 0);

    for (const p of particlesRef.current) {
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.id % 3 === 0) {
        ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.life * 12);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.55);
      }
      ctx.restore();
    }

    if (particlesRef.current.length > 0) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    setPopping(true);
    setTimeout(() => setPopping(false), 180);

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    spawnParticles(originX, originY);
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(animate);

    setTimeout(() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }, 380);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9998]"
        style={{ width: "100vw", height: "100vh" }}
      />
      <a
        href="#projects"
        onClick={handleClick}
        className="btn-primary inline-flex items-center gap-2 select-none"
        style={{
          transform: popping ? "scale(0.9)" : "scale(1)",
          transition: "transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        Xem Projects <ArrowUpRight className="size-4" />
      </a>
    </>
  );
}

