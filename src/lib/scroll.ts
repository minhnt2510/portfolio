"use client";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/** Global scroll state readable from WebGL loops without re-rendering React. */
export const scrollState = { progress: 0, velocity: 0, y: 0 };

let lenis: Lenis | null = null;

export function startLenis() {
  if (lenis || typeof window === "undefined") return lenis;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95, anchors: true });
  lenis.on("scroll", (l: Lenis) => {
    scrollState.progress = l.progress || 0;
    scrollState.velocity = l.velocity || 0;
    scrollState.y = l.scroll || 0;
    ScrollTrigger.update();
  });
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function getLenis() {
  return lenis;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.6 });
  else el.scrollIntoView({ behavior: "smooth" });
}
