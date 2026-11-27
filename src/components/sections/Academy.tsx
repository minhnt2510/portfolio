"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/scroll";
import { education, profile, traits } from "@/data/profile";

export default function Academy() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".academy__head .line > span", {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".academy__head", start: "top 80%" },
      });
      gsap.from(".academy__card", {
        y: 100,
        rotateX: -25,
        opacity: 0,
        stagger: 0.15,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: ".academy__grid", start: "top 80%" },
      });
      gsap.from(".trait", {
        x: -40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: ".traits", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="academy" ref={root} className="section academy">
      <div className="academy__head">
        <div className="section__eyebrow mono">CHAPTER 05 — TRAINING GROUNDS</div>
        <h2 className="display">
          <span className="line"><span>Where the</span></span>
          <span className="line"><span className="text-grad">training happens.</span></span>
        </h2>
      </div>
      <div className="academy__grid">
        <article className="academy__card academy__card--edu" data-tilt="6" data-spot>
          <span className="mono tag">{education.period}</span>
          <h3 className="display">{education.school}</h3>
          <p className="academy__major">{education.major}</p>
          <ul>
            {education.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className="power__spot" />
          <div className="glare" />
        </article>
        <article className="academy__card academy__card--cv" data-tilt="6" data-spot>
          <span className="mono tag">DOSSIER · PDF</span>
          <h3 className="display">The paper version.</h3>
          {profile.cvPath ? (
            <>
              <p>Everything on this page, compressed into one printable sheet — for recruiters who prefer their heroes in A4.</p>
              <div className="academy__cv-actions">
                <a className="btn-glow" href={profile.cvPath} target="_blank" rel="noreferrer" data-magnetic>
                  <span>Open CV</span>
                </a>
                <a className="btn-ghost" href={profile.cvPath} download data-magnetic>
                  Download ↓
                </a>
              </div>
            </>
          ) : (
            <>
              <p>{profile.cvStatus}. In the meantime, this page and my GitHub tell the full story — or just ask me for it.</p>
              <div className="academy__cv-actions">
                <span className="btn-ghost is-disabled"><span className="pulse-dot pulse-dot--amber" /> {profile.cvStatus}</span>
                <a className="btn-glow" href={`mailto:${profile.email}?subject=CV%20request`} data-magnetic>
                  <span>Request by email</span>
                </a>
              </div>
            </>
          )}
          <div className="academy__doc" aria-hidden>
            <i /><i /><i /><i /><i />
          </div>
          <div className="power__spot" />
          <div className="glare" />
        </article>
      </div>
      <div className="traits">
        <div className="section__eyebrow mono">OFF-SCREEN TRAITS</div>
        {traits.map((t, i) => (
          <div key={t} className="trait">
            <span className="mono">0{i + 1}</span>
            <p className="display">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
