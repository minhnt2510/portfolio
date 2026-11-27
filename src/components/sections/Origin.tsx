"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/scroll";
import { origin, profile } from "@/data/profile";
import { SplitWords } from "../ui/fx";

export default function Origin() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".origin__headline .split-w", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.06,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".origin__headline", start: "top 80%" },
      });
      // reading-progress highlight on paragraphs
      gsap.utils.toArray<HTMLElement>(".origin__p").forEach((p) => {
        gsap.fromTo(
          p.querySelectorAll(".split-w"),
          { opacity: 0.15 },
          { opacity: 1, stagger: 0.02, ease: "none", scrollTrigger: { trigger: p, start: "top 85%", end: "bottom 45%", scrub: true } },
        );
      });
      // counters
      gsap.utils.toArray<HTMLElement>(".stat__value").forEach((el) => {
        const raw = el.dataset.value || "";
        const num = parseInt(raw, 10);
        if (isNaN(num)) return;
        const suffix = raw.replace(String(num), "");
        const o = { v: 0 };
        gsap.to(o, {
          v: num,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => (el.textContent = Math.round(o.v) + suffix),
        });
      });
      gsap.from(".power", {
        y: 80,
        opacity: 0,
        rotateX: -30,
        stagger: 0.12,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".origin__powers", start: "top 85%" },
      });
      gsap.from(".origin__photo", {
        clipPath: "inset(100% 0 0 0)",
        duration: 1.6,
        ease: "expo.inOut",
        scrollTrigger: { trigger: ".origin__photo", start: "top 85%" },
      });
      gsap.to(".origin__photo img", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: ".origin__photo", start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="origin" ref={root} className="section origin">
      <div className="section__eyebrow mono">{origin.eyebrow}</div>
      <div className="origin__grid">
        <div className="origin__left">
          <h2 className="origin__headline display">
            {origin.headline.map((l, i) => (
              <span key={i} className={`line ${i === 1 ? "text-grad" : ""}`}>
                <SplitWords text={l} />
              </span>
            ))}
          </h2>
          <figure className="origin__photo" data-tilt="8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.avatar} alt={profile.name} />
            <figcaption className="mono">
              <span>FIG. 01 — THE CIVILIAN</span>
              <span>{profile.hometown} → {profile.basedIn.split(",")[0]}</span>
            </figcaption>
            <div className="glare" />
          </figure>
        </div>
        <div className="origin__right">
          {origin.paragraphs.map((p, i) => (
            <p key={i} className="origin__p">
              <SplitWords text={p} />
            </p>
          ))}
          <div className="origin__stats">
            {origin.stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__value display" data-value={s.value}>
                  {s.value}
                </span>
                <span className="stat__label mono">{s.label}</span>
              </div>
            ))}
          </div>
          <p className="origin__motto mono">“{profile.motto}”</p>
        </div>
      </div>

      <div className="origin__powers">
        <div className="section__eyebrow mono">SUPERPOWERS (CERTIFIED BY STACK OVERFLOW)</div>
        <div className="powers">
          {origin.powers.map((p, i) => (
            <article key={p.title} className="power" data-spot data-tilt="10">
              <span className="power__no mono">0{i + 1}</span>
              <h3 className="display">{p.title}</h3>
              <p>{p.text}</p>
              <div className="power__spot" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
