"use client";
import { useEffect } from "react";
import { gsap } from "@/lib/scroll";

/** Splits a string into animatable characters (keeps words together). */
export function SplitChars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="split-word" aria-hidden>
          {word.split("").map((ch, ci) => (
            <span key={ci} className="split-char">
              {ch}
            </span>
          ))}
          {wi < text.split(" ").length - 1 && <span className="split-char">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

export function SplitWords({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i, arr) => (
        <span key={i}>
          <span className="split-w" aria-hidden>
            {w}
          </span>
          {i < arr.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/**
 * Global pointer FX, set up once:
 *  [data-magnetic] → element drifts toward the cursor
 *  [data-tilt]     → 3D tilt + glare following the cursor (sets --mx/--my)
 *  [data-spot]     → spotlight position vars (--sx/--sy)
 */
export function usePointerFx(active: boolean) {
  useEffect(() => {
    if (!active) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let lastMag: HTMLElement | null = null;
    let lastTilt: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t?.closest) return;
      const mag = t.closest<HTMLElement>("[data-magnetic]");
      if (mag) {
        const r = mag.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        gsap.to(mag, { x: x * 0.3, y: y * 0.35, duration: 0.5, ease: "power3.out" });
        document.body.dataset.cursor = "pointer";
      }
      const tilt = t.closest<HTMLElement>("[data-tilt]");
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const max = Number(tilt.dataset.tilt || 10);
        gsap.to(tilt, { rotateY: (px - 0.5) * max, rotateX: -(py - 0.5) * max, transformPerspective: 900, duration: 0.6, ease: "power3.out" });
        tilt.style.setProperty("--mx", `${px * 100}%`);
        tilt.style.setProperty("--my", `${py * 100}%`);
      }
      const spot = t.closest<HTMLElement>("[data-spot]");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--sx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }
      // reset elements we left
      if (lastMag && lastMag !== mag) {
        gsap.to(lastMag, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
        if (document.body.dataset.cursor === "pointer") delete document.body.dataset.cursor;
      }
      if (lastTilt && lastTilt !== tilt) gsap.to(lastTilt, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "power3.out" });
      lastMag = mag;
      lastTilt = tilt;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [active]);
}
