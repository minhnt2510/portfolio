"use client";
import { useEffect, useRef } from "react";
import { gsap, scrollState } from "@/lib/scroll";
import { statement } from "@/data/profile";

export default function Statement() {
  const root = useRef<HTMLElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);

  // velocity-driven marquees
  useEffect(() => {
    let raf = 0;
    let x = 0;
    let skew = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    if (root.current) io.observe(root.current);
    const loop = () => {
      if (!visible) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
      const v = scrollState.velocity;
      x -= 0.6 + Math.abs(v) * 0.35;
      skew += (Math.max(-12, Math.min(12, v * 0.4)) - skew) * 0.1;
      if (a.current) {
        const w = a.current.scrollWidth / 2;
        a.current.style.transform = `translate3d(${x % w}px,0,0) skewX(${skew}deg)`;
      }
      if (b.current) {
        const w = b.current.scrollWidth / 2;
        b.current.style.transform = `translate3d(${-w - (x % w)}px,0,0) skewX(${-skew}deg)`;
      }
    };
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=180%", scrub: 1, pin: ".statement__pin" },
      });
      gsap.utils.toArray<HTMLElement>(".statement__word").forEach((w, i) => {
        tl.fromTo(
          w,
          { opacity: 0, scale: 2.4, filter: "blur(18px)", z: 300 },
          { opacity: 1, scale: 1, filter: "blur(0px)", z: 0, duration: 1, ease: "power3.out" },
          i * 0.7,
        );
      });
      tl.to(".statement__word:last-child", { color: "#ffc857", textShadow: "0 0 60px rgba(255,200,87,.6)", duration: 0.6 });
      tl.to(".statement__ring", { scale: 1.6, opacity: 0, duration: 1.5 }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  const twice = (s: string) => (
    <>
      <span>{s}&nbsp;</span>
      <span>{s}&nbsp;</span>
    </>
  );

  return (
    <section ref={root} className="statement" aria-label="From pixel to production">
      <div className="statement__pin">
        <div className="statement__track statement__track--a">
          <div ref={a}>{twice(statement.lineA + " " + statement.lineA)}</div>
        </div>
        <div className="statement__words display">
          <div className="statement__ring" />
          {statement.words.map((w) => (
            <span key={w} className="statement__word">
              {w}
            </span>
          ))}
        </div>
        <div className="statement__track statement__track--b">
          <div ref={b}>{twice(statement.lineB + " " + statement.lineB)}</div>
        </div>
      </div>
    </section>
  );
}
