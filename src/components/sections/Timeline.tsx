"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/scroll";
import { journey } from "@/data/journey";

export default function Timeline() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = root.current!.querySelector<SVGPathElement>(".timeline__path");
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: ".timeline__list", start: "top 70%", end: "bottom 70%", scrub: true },
        });
      }
      gsap.to(".timeline__comet", {
        top: "100%",
        ease: "none",
        scrollTrigger: { trigger: ".timeline__list", start: "top 70%", end: "bottom 70%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".episode").forEach((ep, i) => {
        gsap.from(ep.querySelector(".episode__card"), {
          x: i % 2 ? 120 : -120,
          rotateY: i % 2 ? -25 : 25,
          opacity: 0,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: ep, start: "top 80%" },
        });
        gsap.from(ep.querySelector(".episode__year"), {
          scale: 0.4,
          opacity: 0,
          duration: 1.2,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ep, start: "top 80%" },
        });
        gsap.to(ep.querySelector(".episode__year"), {
          yPercent: -40,
          ease: "none",
          scrollTrigger: { trigger: ep, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      gsap.from(".timeline__head .line > span", {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".timeline__head", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" ref={root} className="section timeline">
      <div className="timeline__head">
        <div className="section__eyebrow mono">CHAPTER 03 — THE SEASON SO FAR</div>
        <h2 className="display">
          <span className="line"><span>Five episodes,</span></span>
          <span className="line"><span className="text-grad">one long arc.</span></span>
        </h2>
      </div>
      <div className="timeline__list">
        <svg className="timeline__svg" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden>
          <path className="timeline__path-bg" d="M50 0 C 20 120, 80 220, 50 330 S 20 560, 50 660 S 80 880, 50 1000" />
          <path className="timeline__path" d="M50 0 C 20 120, 80 220, 50 330 S 20 560, 50 660 S 80 880, 50 1000" />
        </svg>
        <div className="timeline__comet" />
        {journey.map((ep, i) => (
          <div key={ep.year} className={`episode ${i % 2 ? "episode--right" : "episode--left"}`}>
            <div className="episode__year display">{ep.year}</div>
            <div className="episode__card" data-spot>
              <span className="mono episode__no">{ep.episode}</span>
              <h3 className="display">{ep.title}</h3>
              <p>{ep.text}</p>
              <div className="chips">
                {ep.tags.map((t) => (
                  <span key={t} className="chip mono">{t}</span>
                ))}
              </div>
              <div className="power__spot" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
