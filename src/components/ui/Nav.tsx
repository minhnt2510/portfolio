"use client";
import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "@/data/profile";
import { scrollState, scrollToId } from "@/lib/scroll";

export default function Nav({ visible }: { visible: boolean }) {
  const bar = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    let lastY = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (bar.current) bar.current.style.transform = `scaleX(${scrollState.progress})`;
      const y = scrollState.y;
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 300);
        lastY = y;
      }
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`nav ${visible ? "is-visible" : ""} ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav__inner">
        <button className="nav__brand" onClick={() => go("top")} data-magnetic>
          <span className="nav__mark">TM</span>
          <span className="nav__name">
            {profile.name}
            <em>®</em>
          </span>
        </button>
        <nav className="nav__links">
          {navLinks.map((l, i) => (
            <button key={l.id} className={active === l.id ? "is-active" : ""} onClick={() => go(l.id)}>
              <small>0{i + 1}</small>
              {l.label}
            </button>
          ))}
        </nav>
        <a className="nav__cta" href={`mailto:${profile.email}`} data-magnetic>
          <span className="pulse-dot" /> Hire me
        </a>
        <button className="nav__burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          <i />
          <i />
        </button>
      </div>
      <div className="nav__progress">
        <div ref={bar} />
      </div>
    </header>
  );
}
