"use client";

import { useEffect, useMemo, useState } from "react";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CVSection } from "@/components/CVSection";
import { Education } from "@/components/Education";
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
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const sectionElement = document.getElementById(id);
      if (!sectionElement) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-35% 0px -45% 0px",
          threshold: 0.2,
        }
      );

      observer.observe(sectionElement);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-500">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-[-16rem] left-[-8rem] h-[30rem] w-[30rem] rounded-full bg-[var(--accent)] opacity-20 blur-[120px]" />
        <div className="absolute right-[-12rem] bottom-[-12rem] h-[32rem] w-[32rem] rounded-full bg-[var(--accent-2)] opacity-20 blur-[130px]" />
      </div>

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
