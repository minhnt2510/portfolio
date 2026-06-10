"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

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
    // Detect touch device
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

    // Smooth lerp animation loop
    const animate = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.12;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.12;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${pos.current.x - 200}px, ${pos.current.y - 200}px)`;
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
      className="pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div className="h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,_rgba(123,159,255,0.12)_0%,_rgba(50,213,255,0.06)_35%,_transparent_70%)]" />
    </div>
  );
}

/**
 * Interactive card wrapper with magnetic tilt effect on hover (desktop only).
 * On mobile, just renders children normally.
 */
export function MagneticCard({
  children,
  className = "",
  intensity = 8,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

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
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      );
      setGlowPos({ x: x * 100, y: y * 100 });
    },
    [intensity],
  );

  const handleLeave = useCallback(() => {
    setTransform("");
    setGlowPos({ x: 50, y: 50 });
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{
        transform: transform || undefined,
        transition: transform ? "transform 0.1s ease-out" : "transform 0.4s ease-out",
      }}
    >
      {/* Hover glow overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(123,159,255,0.12), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Floating animated background orbs that drift slowly.
 */
export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
        className="absolute top-[-16rem] left-[-8rem] h-[34rem] w-[34rem] rounded-full bg-[var(--accent)] opacity-[0.15] blur-[140px]"
      />
      <motion.div
        animate={{
          x: [0, -60, 50, 0],
          y: [0, 70, -50, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 25, ease: "easeInOut", repeat: Infinity }}
        className="absolute right-[-12rem] bottom-[-12rem] h-[36rem] w-[36rem] rounded-full bg-[var(--accent-2)] opacity-[0.15] blur-[150px]"
      />
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -40, 60, 0],
        }}
        transition={{ duration: 30, ease: "easeInOut", repeat: Infinity }}
        className="absolute top-1/2 left-1/3 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] opacity-[0.08] blur-[120px]"
      />
    </div>
  );
}
