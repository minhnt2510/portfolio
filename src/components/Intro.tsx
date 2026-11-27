"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { media } from "@/data/media";
import { music } from "@/lib/music";
import type { IntroCtl } from "./three/IntroScene";

const IntroScene = dynamic(() => import("./three/IntroScene"), { ssr: false });

export default function Intro({ onDone }: { onDone: () => void }) {
  const ctl = useRef<IntroCtl>({ p: 0, speed: 0.08, leaving: 0, boost: 0 });
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const tc = useRef<HTMLSpanElement>(null);
  const [canEnter, setCanEnter] = useState(false);
  const [leaving, setLeaving] = useState(false);

  // DOM HUD synced to the reel progress
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const p = ctl.current.p;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (tc.current) {
        const s = (performance.now() - start) / 1000;
        const f = Math.floor((s * 24) % 24);
        tc.current.textContent = `00:00:${String(Math.floor(s)).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
      }
      if (p > 0.82 && !canEnter) setCanEnter(true);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [canEnter]);

  // scroll / swipe rolls the film faster
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      ctl.current.boost = Math.min(0.9, ctl.current.boost + Math.abs(e.deltaY) * 0.0006);
    };
    let ty = 0;
    const onTs = (e: TouchEvent) => (ty = e.touches[0].clientY);
    const onTm = (e: TouchEvent) => {
      const y = e.touches[0].clientY;
      ctl.current.boost = Math.min(0.9, ctl.current.boost + Math.abs(y - ty) * 0.002);
      ty = y;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") enter();
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTs, { passive: true });
    window.addEventListener("touchmove", onTm, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTs);
      window.removeEventListener("touchmove", onTm);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const enter = () => {
    if (leaving) return;
    setLeaving(true);
    music.play(); // user gesture → audio allowed
    const c = ctl.current;
    const tl = gsap.timeline({ onComplete: onDone });
    if (c.p < 0.8) tl.to(c, { p: 0.86, duration: 0.9, ease: "power2.inOut" });
    tl.to(c, { leaving: 1, duration: 1.5, ease: "power3.in" })
      .to(".intro__flash", { opacity: 1, duration: 0.35, ease: "power2.in" }, "-=0.35")
      .to(root.current, { opacity: 0, duration: 0.7, ease: "power2.out" });
  };

  return (
    <div ref={root} className="intro" role="dialog" aria-label="Welcome intro">
      <video className="intro__video" src={media.introVideo} autoPlay muted loop playsInline />
      <div className="intro__canvas">
        <IntroScene ctl={ctl} />
      </div>
      <div className="intro__grain" />
      <div className="intro__letterbox intro__letterbox--top" />
      <div className="intro__letterbox intro__letterbox--bottom" />

      <div className="intro__hud intro__hud--tl">
        <span className="dot-rec" /> REC · MINH STUDIOS PRESENTS
      </div>
      <div className="intro__hud intro__hud--tr">
        REEL 01 · <span ref={tc}>00:00:00:00</span>
      </div>
      <div className="intro__hud intro__hud--bl">SCROLL TO ROLL THE FILM ↓</div>
      <button className="intro__skip" onClick={enter}>
        SKIP INTRO ⏭
      </button>

      <div className={`intro__enter ${canEnter ? "is-ready" : ""}`}>
        <button className="btn-glow" onClick={enter} data-magnetic>
          <span>ENTER THE WORLD</span>
          <small>♪ sound on — “Timeless”</small>
        </button>
      </div>

      <div className="intro__progress">
        <div ref={bar} />
      </div>
      <div className="intro__flash" />
    </div>
  );
}
