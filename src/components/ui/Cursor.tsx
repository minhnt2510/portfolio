"use client";
import { useEffect, useRef } from "react";

/**
 * Custom cursor: a crisp dot under the pointer + a small, intense light spot
 * that chases it with a comet tail. Reacts to body[data-cursor] states.
 */
export default function Cursor() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) document.documentElement.classList.add("has-custom-cursor");
    const c = canvas.current!;
    const g = c.getContext("2d")!;
    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = w + "px";
      c.style.height = h + "px";
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: w / 2, y: h / 2, down: false, seen: false };
    const chase = { x: w / 2, y: h / 2 };
    const trail: { x: number; y: number }[] = [];
    let ring = 0;
    let press = 0;
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.seen) {
        chase.x = mouse.x;
        chase.y = mouse.y;
        mouse.seen = true;
      }
    };
    const onDown = (e: PointerEvent) => {
      mouse.down = true;
      if (!fine) {
        mouse.x = chase.x = e.clientX;
        mouse.y = chase.y = e.clientY;
        trail.length = 0;
        mouse.seen = true;
      }
    };
    const onUp = () => {
      mouse.down = false;
      if (!fine) mouse.seen = false;
    };
    const onLeave = () => (mouse.seen = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      raf = requestAnimationFrame(tick);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      if (!mouse.seen) {
        trail.length = 0;
        return;
      }

      // chaser follows with springy lag
      const k = 1 - Math.pow(0.0009, dt);
      chase.x += (mouse.x - chase.x) * k;
      chase.y += (mouse.y - chase.y) * k;
      trail.unshift({ x: chase.x, y: chase.y });
      if (trail.length > 22) trail.pop();

      const state = document.body.dataset.cursor || "";
      const target = state === "grab" || state === "grabbing" ? 26 : state === "pointer" ? 20 : state === "scan" ? 34 : 0;
      ring += (target - ring) * (1 - Math.pow(0.001, dt));
      press += ((mouse.down ? 1 : 0) - press) * (1 - Math.pow(0.0001, dt));

      g.globalCompositeOperation = "lighter";
      // comet tail
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        const a = 1 - i / trail.length;
        const r = 1.5 + a * 5;
        g.fillStyle = `rgba(92,225,255,${0.22 * a})`;
        g.beginPath();
        g.arc(p.x, p.y, r, 0, Math.PI * 2);
        g.fill();
      }
      // chasing light spot (small & intense)
      const glow = g.createRadialGradient(chase.x, chase.y, 0, chase.x, chase.y, 26);
      glow.addColorStop(0, "rgba(255,255,255,1)");
      glow.addColorStop(0.12, "rgba(170,245,255,0.95)");
      glow.addColorStop(0.35, "rgba(92,225,255,0.35)");
      glow.addColorStop(1, "rgba(92,225,255,0)");
      g.fillStyle = glow;
      g.beginPath();
      g.arc(chase.x, chase.y, 26, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(chase.x, chase.y, 3.2, 0, Math.PI * 2);
      g.fill();

      g.globalCompositeOperation = "source-over";
      if (!fine) return; // touch: light trail only
      // precise dot
      g.fillStyle = "#ffc857";
      g.beginPath();
      g.arc(mouse.x, mouse.y, 2.6 - press, 0, Math.PI * 2);
      g.fill();

      // contextual ring
      if (ring > 0.5) {
        g.strokeStyle = state === "scan" ? "rgba(92,225,255,0.9)" : "rgba(255,200,87,0.85)";
        g.lineWidth = 1.5;
        g.beginPath();
        g.arc(mouse.x, mouse.y, ring * (1 - press * 0.25), 0, Math.PI * 2);
        g.stroke();
        if (state === "scan") {
          const t = now / 1000;
          for (let i = 0; i < 4; i++) {
            const a = t * 2 + (i * Math.PI) / 2;
            g.beginPath();
            g.moveTo(mouse.x + Math.cos(a) * (ring + 4), mouse.y + Math.sin(a) * (ring + 4));
            g.lineTo(mouse.x + Math.cos(a) * (ring + 12), mouse.y + Math.sin(a) * (ring + 12));
            g.stroke();
          }
        }
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden />;
}
