"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, getLenis } from "@/lib/scroll";
import { bSides, missions, repoCard, repoUrl, GITHUB_USER, type Mission } from "@/data/projects";

/**
 * "Mission reel": a sticky 3D stage where project cards fly toward the camera
 * along a snaking, bobbing path as you scroll — like shots in a film reel.
 */
export default function Missions() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shots = useRef<(HTMLElement | null)[]>([]);
  const progress = useRef({ target: 0, current: 0 });
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const N = missions.length;

  useEffect(() => {
    // "lite" = phones / touch: fewer layers, no idle animation, no snapping
    const lite = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => (progress.current.target = self.progress),
        snap: lite ? undefined : {
          snapTo: 1 / (N - 1),
          duration: { min: 0.25, max: 0.8 },
          delay: 0.08,
          ease: "power2.inOut",
        },
      });
      gsap.from(".reel__title .line > span", {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);

    // render loop (only while the reel is on screen)
    let raf = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    if (root.current) io.observe(root.current);

    let last = performance.now();
    let lastP = -1;
    function loop(now: number) {
      if (!visible) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const pr = progress.current;
      pr.current += (pr.target - pr.current) * (1 - Math.pow(0.0008, dt));
      const p = pr.current * (N - 1);
      const t = now / 1000;
      const m = lite;
      // in lite mode nothing moves while the user isn't scrolling → skip the frame entirely
      if (m && Math.abs(p - lastP) < 0.0005) return;
      lastP = p;
      const W = window.innerWidth;
      const H = window.innerHeight;

      shots.current.forEach((el, i) => {
        if (!el) return;
        const d = i - p; // >0: still coming, <0: already passed
        const ad = Math.abs(d);
        const far = m ? d > 2.2 || d < -0.55 : d > 4.5 || d < -1.6;
        if (far) {
          if (el.style.display !== "none") el.style.display = "none";
          return;
        }
        if (el.style.display !== "grid") el.style.display = "grid";
        // snaking path: upcoming shots wait off to alternating sides, then swing in
        const side = Math.sin(i * 2.1 + 0.6);
        const sway = m ? 0.75 : 0.95;
        const x = d > 0 ? side * Math.min(d, 3) * W * sway * (0.6 + 0.4 * Math.sin(d * 1.3 + i)) : d * W * 0.25 * side;
        const bob = m ? 0 : Math.sin(t * 1.3 + i * 1.7) * 12 * (1 - Math.min(ad, 1) * 0.3);
        const y = (d > 0 ? -Math.min(d, 3) * H * (m ? 0.32 : 0.28) * Math.cos(i * 1.3) : -d * H * 0.08) + bob;
        const z = -d * (m ? 700 : 1000) + (d < 0 ? -d * (m ? 120 : 600) : 0);
        const ry = d * (m ? -10 : -22) + (m ? 0 : Math.sin(t * 0.7 + i) * 2);
        const rz = Math.sin(d * 1.1 + i) * d * (m ? 3 : 5);
        if (m) {
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        } else {
          const rx = Math.cos(t * 0.9 + i) * 2 - d * 4;
          el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
        }
        const op = d < 0 ? Math.max(0, 1 + d * (m ? 2 : 1.4)) : Math.max(0, 1 - Math.max(0, d - 2.6) * 0.6);
        el.style.opacity = String(op);
        el.style.setProperty("--dim", String(Math.min(0.75, Math.max(0, d) * 0.28)));
        el.style.zIndex = String(Math.round(500 - d * 50));
        el.style.pointerEvents = ad < 0.45 ? "auto" : "none";
      });

      const a = Math.min(N - 1, Math.max(0, Math.round(p)));
      if (a !== activeRef.current) {
        activeRef.current = a;
        setActive(a);
      }
      if (stage.current) {
        stage.current.style.setProperty("--p", pr.current.toFixed(4));
        if (!m) stage.current.style.setProperty("--tilt", String(Math.sin(t * 0.4) * 1.5));
      }
    }

    return () => {
      ctx.revert();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [N]);

  const goTo = (i: number) => {
    const st = ScrollTrigger.getAll().find((s) => s.trigger === root.current);
    if (!st) return;
    const y = st.start + (st.end - st.start) * (i / (N - 1));
    const l = getLenis();
    if (l) l.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const cur = missions[active];

  return (
    <section id="missions" className="missions">
     <div ref={root} className="reel" style={{ height: `${N * 85 + 60}vh` }}>
      <div className="reel__stage" ref={stage} style={{ ["--h" as string]: cur.hue }}>
        <div className="reel__bg-word display" aria-hidden key={cur.code}>
          {cur.name}
        </div>
        <div className="reel__sprockets reel__sprockets--top" aria-hidden />
        <div className="reel__sprockets reel__sprockets--bottom" aria-hidden />
        <div className="reel__grain" aria-hidden />

        <header className="reel__title">
          <div className="section__eyebrow mono">CHAPTER 02 — MISSION REEL</div>
          <h2 className="display">
            <span className="line"><span>Things I built</span></span>
            <span className="line"><span className="text-grad">and shipped.</span></span>
          </h2>
        </header>

        <div className="reel__hud mono">
          <span className="reel__rec" /> SCENE {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          <span className="reel__hud-name">{cur.name.toUpperCase()}</span>
        </div>

        <div className="reel__space">
          {missions.map((m, i) => (
            <Shot key={m.code} m={m} i={i} refFn={(el) => (shots.current[i] = el)} active={i === active} />
          ))}
        </div>

        <nav className="reel__dots" aria-label="Missions">
          {missions.map((m, i) => (
            <button key={m.code} className={i === active ? "is-active" : ""} onClick={() => goTo(i)} aria-label={m.name}>
              <span>{m.name}</span>
            </button>
          ))}
        </nav>
        <div className="reel__progress"><i /></div>
        <p className="reel__hint mono">SCROLL TO ROLL · CLICK A SHOT TO OPEN IT</p>
      </div>
     </div>

      <BSides />
    </section>
  );
}

function Shot({ m, i, refFn, active }: { m: Mission; i: number; refFn: (el: HTMLElement | null) => void; active: boolean }) {
  const primary = m.demoUrl || (m.repo ? repoUrl(m.repo) : null);
  const [imgOk, setImgOk] = useState(true);
  const img = m.repo ? repoCard(m.repo) : null;
  const open = () => {
    if (primary) window.open(primary, "_blank", "noopener");
  };
  return (
    <article
      ref={refFn}
      className={`shot ${active ? "is-active" : ""} ${primary ? "is-link" : ""}`}
      style={{ ["--h" as string]: m.hue }}
      onClick={open}
      role={primary ? "link" : undefined}
      tabIndex={active && primary ? 0 : -1}
      onKeyDown={(e) => e.key === "Enter" && open()}
      aria-label={primary ? `Open ${m.name}` : m.name}
    >
      <div className="shot__media">
        {img && imgOk ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="shot__img" src={img} alt={`${m.name} repository card`} loading={i < 2 ? "eager" : "lazy"} decoding="async" width={1200} height={600} onError={() => setImgOk(false)} />
          </>
        ) : (
          <div className="shot__poster">
            <span className="display">{m.name}</span>
            <code>{m.tech.slice(0, 4).join(" · ")}</code>
          </div>
        )}
        <div className="shot__media-tag mono">
          <span>{m.code}</span>
          <span>{m.repo ? `${GITHUB_USER}/${m.repo}` : "private · local"}</span>
        </div>
        <div className="shot__play" aria-hidden>{m.demoUrl ? "▶ LIVE" : m.repo ? "</> REPO" : "IN PROGRESS"}</div>
      </div>
      <div className="shot__body">
        <div className="shot__meta mono">
          <span>{m.type.toUpperCase()}</span>
          <span>{m.year}</span>
        </div>
        <h3 className="display">{m.name}</h3>
        <p className="shot__tagline">{m.tagline}</p>
        <p className="shot__desc">{m.description}</p>
        <ul>
          {m.highlights.slice(0, 4).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="chips">
          {m.tech.slice(0, 9).map((t) => (
            <span key={t} className="chip mono">{t}</span>
          ))}
        </div>
        <div className="shot__links mono" onClick={(e) => e.stopPropagation()}>
          {m.demoUrl && (
            <a href={m.demoUrl} target="_blank" rel="noreferrer" className="is-primary">Live demo ↗</a>
          )}
          {m.repo && (
            <a href={repoUrl(m.repo)} target="_blank" rel="noreferrer">Source ↗</a>
          )}
          {!m.repo && !m.demoUrl && <span className="is-muted">Repo coming soon</span>}
        </div>
      </div>
      <div className="shot__shine" aria-hidden />
    </article>
  );
}

function BSides() {
  return (
    <div className="bsides">
      <div className="section__eyebrow mono">B-SIDES — MORE FROM GITHUB</div>
      <div className="bsides__grid">
        {bSides.map((b) => (
          <a key={b.repo} className="bside" href={repoUrl(b.repo)} target="_blank" rel="noreferrer" data-spot>
            <span className="mono bside__lang"><i data-lang={b.lang} /> {b.lang}</span>
            <h4 className="display">{b.repo}</h4>
            <p>{b.text}</p>
            <span className="mono bside__go">github ↗</span>
            <div className="power__spot" />
          </a>
        ))}
        <a className="bside bside--all" href={`https://github.com/${GITHUB_USER}?tab=repositories`} target="_blank" rel="noreferrer">
          <h4 className="display">All repositories ↗</h4>
          <p className="mono">github.com/{GITHUB_USER}</p>
        </a>
      </div>
    </div>
  );
}
