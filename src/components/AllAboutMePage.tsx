"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CVSection } from "@/components/CVSection";
import { Education } from "@/components/Education";
import { AnimatedBackground, CursorGlow, FallingStars, SparkleTrail } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { FunFacts } from "@/components/FunFacts";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Navbar, type ThemeMode } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { journey } from "@/data/journey";
import { navLinks, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export function AllAboutMePage() {
  const sectionIds = useMemo(() => navLinks.map((item) => item.id), []);
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "home");
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "dark";
    const savedTheme = window.localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    return "dark"; // Always default to dark on first visit
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  // Scroll-position-based active section detection.
  // This replaces the old IntersectionObserver approach which couldn't
  // handle short sections (Education, CV, etc.) reliably.
  const rafId = useRef<number>(0);

  const detectActiveSection = useCallback(() => {
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // If we're near the bottom, activate the last section
    if (scrollY + viewportHeight >= docHeight - 60) {
      setActiveSection(sectionIds[sectionIds.length - 1]);
      return;
    }

    // Find the section whose top is closest to viewport center
    const viewportCenter = scrollY + viewportHeight * 0.38;
    let closest = sectionIds[0];
    let closestDist = Infinity;

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const elTop = rect.top + scrollY;
      const elCenter = elTop + rect.height / 2;
      const dist = Math.abs(elCenter - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closest = id;
      }
    }
    setActiveSection(closest);
  }, [sectionIds]);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(detectActiveSection);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Run once on mount
    detectActiveSection();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, [detectActiveSection]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-500">
      <AnimatedBackground />
      <CursorGlow />
      <SparkleTrail />
      <FallingStars />

      <div className="noise-overlay" />

      <Navbar
        links={navLinks}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />

      <main className="relative z-10">
        <Hero id="home" profile={profile} />
        <About id="about" profile={profile} />
        <Journey id="journey" items={journey} />
        <Skills id="skills" groups={skillGroups} />
        <Projects id="projects" items={projects} />
        <Education id="education" profile={profile} />
        <FunFacts id="fun-facts" items={profile.personalSide} />
        <CVSection id="cv" profile={profile} />
        <Contact id="contact" profile={profile} />
      </main>

      <Footer profile={profile} />
    </div>
  );
}
