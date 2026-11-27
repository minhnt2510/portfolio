"use client";
import { useEffect, useState } from "react";
import { views } from "@/data/profile";

/**
 * Page-view counter. Counts real visits with the free Abacus counter API (abacus.jasoncameron.dev)
 * (one hit per browser session) and adds them on top of `views.base`.
 * If the service is unreachable it falls back to a per-browser count.
 */
let cached: Promise<number> | null = null;

function fetchCount(): Promise<number> {
  if (cached) return cached;
  const counted = sessionStorage.getItem("tm-viewed") === "1";
  const url = `https://abacus.jasoncameron.dev/${counted ? "get" : "hit"}/${views.namespace}/${views.key}`;
  cached = fetch(url)
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((j: { value?: number }) => {
      sessionStorage.setItem("tm-viewed", "1");
      return views.base + (j.value ?? 0);
    })
    .catch(() => {
      let local = Number(localStorage.getItem("tm-local-views") || "0");
      if (!counted) {
        local += 1;
        localStorage.setItem("tm-local-views", String(local));
        sessionStorage.setItem("tm-viewed", "1");
      }
      return views.base + local;
    });
  return cached;
}

export default function ViewCounter({ className = "" }: { className?: string }) {
  const [n, setN] = useState<number | null>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let alive = true;
    fetchCount().then((v) => alive && setN(v));
    return () => {
      alive = false;
    };
  }, []);

  // roll the number up
  useEffect(() => {
    if (n == null) return;
    let raf = 0;
    const start = performance.now();
    const from = Math.max(0, n - 120);
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 1600);
      const e = 1 - Math.pow(1 - k, 4);
      setShown(Math.round(from + (n - from) * e));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n]);

  return (
    <span className={`views mono ${className}`} title="Page views">
      <span className="views__eye" aria-hidden>
        ◉
      </span>
      {n == null ? "—" : shown.toLocaleString("en-US")} views
    </span>
  );
}
