"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/scroll";
import { profile } from "@/data/profile";
import { SplitChars } from "../ui/fx";
import ViewCounter from "../ui/ViewCounter";

export default function Signal() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".signal__title .split-char", {
        yPercent: 120,
        rotate: 12,
        opacity: 0,
        stagger: 0.025,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".signal__title", start: "top 85%" },
      });
      gsap.from(".signal__row > *", {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".signal__row", start: "top 90%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="signal" ref={root} className="section signal">
      <div className="section__eyebrow mono">FINAL CHAPTER — OPEN A CHANNEL</div>
      <h2 className="signal__title display">
        <SplitChars text="LET'S BUILD" className="block" />
        <SplitChars text="SOMETHING" className="block text-outline" />
        <SplitChars text="TIMELESS." className="block text-grad" />
      </h2>
      <p className="signal__lead">
        {profile.availability}. Got a product idea, a bug that scares you or just want to talk React vs. everything? My inbox is always open.
      </p>
      <div className="signal__row">
        <button className="signal__email display" onClick={copy} data-magnetic>
          {profile.email}
          <span className="mono">{copied ? "copied ✓" : "click to copy"}</span>
        </button>
      </div>
      <div className="signal__row signal__links">
        <a href={`mailto:${profile.email}`} className="btn-glow" data-magnetic><span>Send an email</span></a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost" data-magnetic>GitHub ↗</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost" data-magnetic>LinkedIn ↗</a>
        <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="btn-ghost" data-magnetic>{profile.phone}</a>
      </div>
      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {profile.name} — handcrafted with Next.js, Three.js & too much coffee.</span>
        <span>{profile.basedIn} · GMT+7 · <ViewCounter /></span>
      </footer>
    </section>
  );
}
