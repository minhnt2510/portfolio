"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Soft glowing orb that follows the mouse cursor on desktop.
 * Hidden on touch devices. Uses requestAnimationFrame for smooth 60fps tracking.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);
  const [visible, setVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const animate = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.1;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.1;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${pos.current.x - 250}px, ${pos.current.y - 250}px)`;
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf.current);
    };
  }, [visible]);

  if (isTouch) return null;

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-700"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div className="h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,_rgba(123,159,255,0.14)_0%,_rgba(50,213,255,0.07)_35%,_transparent_70%)]" />
    </div>
  );
}

/**
 * Interactive card wrapper with magnetic tilt effect on hover (desktop only).
 */
export function MagneticCard({
  children,
  className = "",
  intensity = 7,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - y) * intensity;
      const rotateY = (x - 0.5) * intensity;
      setTransform(
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`,
      );
      setGlowPos({ x: x * 100, y: y * 100 });
    },
    [intensity],
  );

  const handleLeave = useCallback(() => {
    setTransform("");
    setGlowPos({ x: 50, y: 50 });
    setIsHovered(false);
  }, []);

  const handleEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={handleEnter}
      className={`relative ${className}`}
      style={{
        transform: transform || undefined,
        transition: transform ? "transform 0.08s ease-out" : "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)",
      }}
    >
      {/* Hover glow overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-400"
        style={{
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(123,159,255,0.15), transparent 55%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Floating animated background orbs — CSS keyframes for GPU-composited performance.
 * Replaced framer-motion JS animations to fix mobile jank.
 */
export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Top-left blue orb */}
      <div
        className="animate-orb-1 absolute top-[-18rem] left-[-10rem] h-[38rem] w-[38rem] rounded-full bg-[var(--accent)] opacity-[0.18] blur-[150px]"
        style={{ willChange: "transform" }}
      />
      {/* Bottom-right cyan orb */}
      <div
        className="animate-orb-2 absolute right-[-14rem] bottom-[-14rem] h-[40rem] w-[40rem] rounded-full bg-[var(--accent-2)] opacity-[0.16] blur-[160px]"
        style={{ willChange: "transform" }}
      />
      {/* Center purple mid orb */}
      <div
        className="animate-orb-3 absolute top-1/2 left-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] opacity-[0.1] blur-[130px]"
        style={{ willChange: "transform" }}
      />
      {/* Extra top-right faint orb */}
      <div
        className="animate-orb-4 absolute top-[10%] right-[-6rem] h-[22rem] w-[22rem] rounded-full bg-[var(--accent)] opacity-[0.1] blur-[120px]"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}

/**
 * Scroll-based parallax wrapper — children move at a slower rate than the page scroll.
 */
export function ParallaxWrap({
  children,
  speed = 0.25,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Animated counter that counts up to a target number when in view.
 */
export function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const duration = 1400;
    const fps = 60;
    const totalFrames = Math.round((duration / 1000) * fps);
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (frame >= totalFrames) clearInterval(timer);
    }, 1000 / fps);
    return () => clearInterval(timer);
  }, [started, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/**
 * SparkleTrail — tiny glowing stars that spawn at cursor position and drift upward.
 * Only on desktop, hidden on touch.
 */
type Sparkle = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  hue: number;
};

export function SparkleTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparkles = useRef<Sparkle[]>([]);
  const mouse = useRef({ x: -999, y: -999 });
  const raf = useRef<number>(0);
  const [isTouch, setIsTouch] = useState(true);
  const idCounter = useRef(0);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      // Spawn 2-3 sparkles per move event
      const count = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i++) {
        sparkles.current.push({
          id: idCounter.current++,
          x: e.clientX + (Math.random() - 0.5) * 12,
          y: e.clientY + (Math.random() - 0.5) * 12,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -1.2 - Math.random() * 1.8,
          life: 1,
          size: 2.5 + Math.random() * 3.5,
          hue: Math.random() * 60 + 200, // blue-cyan range
        });
      }
      // Keep max 80 sparkles
      if (sparkles.current.length > 80) {
        sparkles.current = sparkles.current.slice(-80);
      }
    };

    window.addEventListener("mousemove", onMove);

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      sparkles.current = sparkles.current
        .map((s) => ({
          ...s,
          x: s.x + s.vx,
          y: s.y + s.vy,
          vy: s.vy - 0.03,
          life: s.life - 0.04,
        }))
        .filter((s) => s.life > 0);

      for (const s of sparkles.current) {
        const alpha = s.life;
        const r = s.size * s.life;
        // Draw 4-point star
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `hsl(${s.hue}, 100%, 72%)`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `hsl(${s.hue}, 100%, 80%)`;
        ctx.translate(s.x, s.y);
        ctx.rotate(s.life * 6);
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const angle = (i / 4) * Math.PI * 2;
          const outerX = Math.cos(angle) * r;
          const outerY = Math.sin(angle) * r;
          const innerAngle = angle + Math.PI / 4;
          const innerX = Math.cos(innerAngle) * (r * 0.38);
          const innerY = Math.sin(innerAngle) * (r * 0.38);
          if (i === 0) ctx.moveTo(outerX, outerY);
          else ctx.lineTo(outerX, outerY);
          ctx.lineTo(innerX, innerY);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      raf.current = requestAnimationFrame(draw);
    };

    raf.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  if (isTouch) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9997]"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}

/**
 * FallingStars — shooting stars that streak across the sky.
 * Canvas-based, works on both desktop and mobile (with reduced rate on mobile).
 */
type Star = {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  hue: number;
  size: number;
};

export function FallingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stars = useRef<Star[]>([]);
  const raf = useRef<number>(0);
  const lastSpawn = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsMobile(isTouchDevice);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnStar = () => {
      const angle = -25 + (Math.random() - 0.5) * 20;
      const rad = (angle * Math.PI) / 180;
      stars.current.push({
        x: canvas!.width * (0.5 + Math.random() * 0.5),
        y: -10 - Math.random() * 100,
        length: 120 + Math.random() * 180,
        speed: 4 + Math.random() * 6,
        angle: rad,
        opacity: 0.3 + Math.random() * 0.7,
        hue: 200 + Math.random() * 60,
        size: 1 + Math.random() * 1.5,
      });
    };

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = Date.now();
      const spawnInterval = isMobile ? 3000 : 1800;
      if (now - lastSpawn.current > spawnInterval + Math.random() * 2000) {
        spawnStar();
        if (!isMobile && Math.random() > 0.6) spawnStar();
        lastSpawn.current = now;
      }

      if (stars.current.length > 8) {
        stars.current = stars.current.slice(-8);
      }

      stars.current = stars.current
        .map((s) => ({
          ...s,
          x: s.x + Math.cos(s.angle) * s.speed,
          y: s.y + Math.sin(s.angle) * s.speed,
          opacity: s.opacity - 0.005,
        }))
        .filter((s) => s.opacity > 0 && s.y < canvas.height + 50);

      for (const s of stars.current) {
        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.opacity);

        const gradient = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        gradient.addColorStop(0, `hsla(${s.hue}, 100%, 85%, ${s.opacity})`);
        gradient.addColorStop(0.3, `hsla(${s.hue}, 100%, 70%, ${s.opacity * 0.6})`);
        gradient.addColorStop(1, `hsla(${s.hue}, 100%, 60%, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = s.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Outer glow
        ctx.strokeStyle = `hsla(${s.hue}, 100%, 80%, ${s.opacity * 0.25})`;
        ctx.lineWidth = s.size * 4;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright head
        ctx.shadowBlur = 12;
        ctx.shadowColor = `hsla(${s.hue}, 100%, 80%, 0.8)`;
        ctx.fillStyle = `hsla(${s.hue}, 100%, 95%, ${s.opacity})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      raf.current = requestAnimationFrame(draw);
    };

    raf.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf.current);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}

