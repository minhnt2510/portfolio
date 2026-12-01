"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/scroll";
import { profile } from "@/data/profile";
import { media } from "@/data/media";
import { scrollToId } from "@/lib/scroll";
import { SplitChars } from "../ui/fx";
import ViewCounter from "../ui/ViewCounter";
import type { ScanInfo } from "../three/Lanyard";

const Lanyard = dynamic(() => import("../three/Lanyard"), { ssr: false });

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [locked, setLocked] = useState(false);
  const [scan, setScan] = useState<ScanInfo>({ hovering: false, progress: 0 });
  const [roleIdx, setRoleIdx] = useState(0);
  const [inView, setInView] = useState(true);
  const [lite] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 760px), (pointer: coarse)").matches);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const toggleLock = useCallback(() => setLocked((l) => !l), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "l" || e.key === "L") && !(e.target as HTMLElement)?.closest("input,textarea")) toggleLock();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleLock]);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!ready || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero__kicker", { y: 30, opacity: 0, duration: 1 })
        .from(".hero__title .split-char", { yPercent: 120, rotateX: -80, opacity: 0, stagger: 0.035, duration: 1.4 }, "-=0.7")
        .from(".hero__role", { y: 20, opacity: 0, duration: 1 }, "-=1")
        .from(".hero__tagline", { y: 20, opacity: 0, duration: 1 }, "-=0.85")
        .from(".hero__ctas > *", { y: 24, opacity: 0, stagger: 0.1, duration: 1 }, "-=0.8")
        .from(".hero__meta > *", { opacity: 0, stagger: 0.08, duration: 0.8 }, "-=0.7")
        .from(".hero__stage", { opacity: 0, scale: 0.92, duration: 1.6 }, 0.2)
        .from(".hero__hud--status, .hero__lockbtn", { opacity: 0, x: 20, stagger: 0.1, duration: 1 }, 0.9);

      // parallax out on scroll
      gsap.to(".hero__copy", {
        yPercent: -18,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero__video", {
        scale: 1.25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const pct = Math.round(scan.progress * 100);
  const transformed = locked && scan.hovering && scan.progress >= 1;

  return (
    <section id="top" ref={root} className={`hero ${transformed ? "is-hero" : ""}`}>
      <video className="hero__video" src={media.heroVideo} autoPlay muted loop playsInline />
      <div className="hero__veil" />
      <div className="hero__grid" />

      <div className="hero__copy">
        <p className="hero__kicker mono">
          <span className="pulse-dot" /> PLAYER ONE — READY · {profile.basedIn.toUpperCase()}
        </p>
        <h1 className="hero__title">
          <SplitChars text={profile.firstName} className="hero__line hero__line--solid" />
          <SplitChars text={profile.lastName + "."} className="hero__line hero__line--outline" />
        </h1>
        <p className="hero__role">
          <span className="mono">&gt;_</span>
          <span key={roleIdx} className="hero__role-text">
            {profile.roles[roleIdx]}
          </span>
        </p>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__ctas">
          <button className="btn-glow" data-magnetic onClick={() => scrollToId("missions")}>
            <span>View missions</span>
          </button>
          {profile.cvPath ? (
            <a className="btn-ghost" data-magnetic href={profile.cvPath} target="_blank" rel="noreferrer">
              Download CV ↓
            </a>
          ) : (
            <span className="btn-ghost is-disabled" aria-disabled>
              <span className="pulse-dot pulse-dot--amber" /> {profile.cvStatus}
            </span>
          )}
        </div>
        <div className="hero__meta mono">
          <span>● {profile.availability}</span>
          <ViewCounter />
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      <div className="hero__stage">
        <div className="hero__halo" />
        {ready && (inView || !lite) && <Lanyard locked={locked} onToggleLock={toggleLock} onScan={setScan} active={inView} />}

        <div className="hero__hud hero__hud--status mono">
          <span className={`led ${locked ? "led--on" : ""}`} />
          {locked ? "CARD LOCKED — hover my photo to scan" : "Drag & throw the card · click the padlock to lock"}
        </div>

        <div className={`hero__hud hero__hud--scan mono ${locked && scan.hovering ? "is-active" : ""}`}>
          <div className="scan__row">
            <span>IDENTITY SCAN</span>
            <b>{pct}%</b>
          </div>
          <div className="scan__bar">
            <i style={{ transform: `scaleX(${scan.progress})` }} />
          </div>
          <div className="scan__result">
            {transformed ? (
              <>
                MATCH FOUND → <strong>{profile.heroAlias}</strong>
                <br />
                powers: pixel vision · api telepathy · container shield
              </>
            ) : (
              "analysing civilian identity…"
            )}
          </div>
        </div>

        <button className={`hero__lockbtn mono ${locked ? "is-locked" : ""}`} onClick={toggleLock}>
          {locked ? "🔒 UNLOCK (L)" : "🔓 LOCK (L)"}
        </button>
      </div>

      <div className="hero__scroll mono" onClick={() => scrollToId("origin")}>
        <span>SCROLL</span>
        <i />
      </div>
    </section>
  );
}
