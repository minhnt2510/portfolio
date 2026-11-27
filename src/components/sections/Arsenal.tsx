"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/scroll";
import { arsenal, type Level } from "@/data/skills";

const TechSphere = dynamic(() => import("../three/TechSphere"), { ssr: false });

const levelValue: Record<Level, number> = { "Daily driver": 1, Confident: 0.72, "Leveling up": 0.45 };

export default function Arsenal() {
  const root = useRef<HTMLElement>(null);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".arsenal__head .line > span", {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".arsenal__head", start: "top 80%" },
      });
      gsap.from(".arsenal__sphere", {
        scale: 0.6,
        opacity: 0,
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: { trigger: ".arsenal__sphere", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // animate meters when the tab changes
  useEffect(() => {
    if (!root.current) return;
    const rows = root.current.querySelectorAll(".skill");
    gsap.fromTo(rows, { x: 40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.05, duration: 0.7, ease: "expo.out" });
    gsap.fromTo(
      root.current.querySelectorAll(".skill__meter i"),
      { scaleX: 0 },
      { scaleX: (_: number, el: HTMLElement) => Number(el.dataset.v), stagger: 0.05, duration: 1.2, ease: "expo.out" },
    );
  }, [tab]);

  const group = arsenal[tab];

  return (
    <section id="arsenal" ref={root} className="section arsenal">
      <div className="arsenal__head">
        <div className="section__eyebrow mono">CHAPTER 04 — THE ARSENAL</div>
        <h2 className="display">
          <span className="line"><span>Tools of</span></span>
          <span className="line"><span className="text-grad">the trade.</span></span>
        </h2>
      </div>
      <div className="arsenal__grid">
        <div className="arsenal__sphere">
          <TechSphere />
          <p className="mono arsenal__hint">drag to spin · hover a word</p>
        </div>
        <div className="arsenal__panel">
          <div className="tabs">
            {arsenal.map((g, i) => (
              <button key={g.category} className={i === tab ? "is-active" : ""} onClick={() => setTab(i)}>
                <span>{g.icon}</span> {g.category}
              </button>
            ))}
          </div>
          <p className="arsenal__blurb display">{group.blurb}</p>
          <ul className="skills">
            {group.skills.map((s) => (
              <li key={s.name} className="skill">
                <div className="skill__row">
                  <span>{s.name}</span>
                  <span className={`mono skill__lvl lvl-${levelValue[s.level] === 1 ? "a" : levelValue[s.level] > 0.6 ? "b" : "c"}`}>{s.level}</span>
                </div>
                <div className="skill__meter">
                  <i data-v={levelValue[s.level]} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
