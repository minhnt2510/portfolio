"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { startLenis, getLenis, ScrollTrigger } from "@/lib/scroll";
import Cursor from "./ui/Cursor";
import MusicDock from "./ui/MusicDock";
import Nav from "./ui/Nav";
import { usePointerFx } from "./ui/fx";
import Intro from "./Intro";
import Hero from "./sections/Hero";
import Origin from "./sections/Origin";
import Statement from "./sections/Statement";
import Missions from "./sections/Missions";
import Timeline from "./sections/Timeline";
import Arsenal from "./sections/Arsenal";
import Academy from "./sections/Academy";
import Signal from "./sections/Signal";

const NebulaBackground = dynamic(() => import("./three/NebulaBackground"), { ssr: false });

export default function Experience() {
  const [phase, setPhase] = useState<"intro" | "site">("intro");

  usePointerFx(phase === "site");

  useEffect(() => {
    // lock scrolling while the intro plays
    if (phase === "intro") {
      document.documentElement.classList.add("is-locked");
      window.scrollTo(0, 0);
      return;
    }
    document.documentElement.classList.remove("is-locked");
    startLenis();
    getLenis()?.scrollTo(0, { immediate: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [phase]);

  // ?skip in the URL jumps straight to the site (handy while developing)
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("skip")) setPhase("site");
  }, []);

  return (
    <>
      <Cursor />
      {phase === "intro" && <Intro onDone={() => setPhase("site")} />}
      <MusicDock visible={phase === "site"} />
      <NebulaBackground />
      <Nav visible={phase === "site"} />
      <main className={`site ${phase === "site" ? "is-ready" : ""}`}>
        <Hero ready={phase === "site"} />
        <Origin />
        <Statement />
        <Missions />
        <Timeline />
        <Arsenal />
        <Academy />
        <Signal />
      </main>
    </>
  );
}
