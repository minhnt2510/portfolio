"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, MoonStar, SunMedium, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { NavItem } from "@/data/profile";

export type ThemeMode = "dark" | "light";

type NavbarProps = {
  links: NavItem[];
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
};

function NavItems({
  links,
  activeSection,
  onClick,
}: {
  links: NavItem[];
  activeSection: string;
  onClick?: () => void;
}) {
  return (
    <>
      {links.map((link) => {
        const isActive = activeSection === link.id;
        return (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={onClick}
            aria-current={isActive ? "page" : undefined}
            className={clsx(
              "relative rounded-full px-3 py-2 text-xs font-medium tracking-wide transition-colors duration-300",
              isActive
                ? "text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
            )}
          >
            {isActive && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 -z-10 rounded-full bg-[var(--accent)] shadow-[0_8px_24px_-10px_rgba(80,121,255,0.9)]"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">{link.label}</span>
          </a>
        );
      })}
    </>
  );
}

export function Navbar({
  links,
  activeSection,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-3 sm:px-6">
      <motion.div
        className="mx-auto w-full max-w-6xl"
        animate={{ paddingTop: scrolled ? "0px" : "4px" }}
        transition={{ duration: 0.3 }}
      >
        <div
          className={clsx(
            "glass rounded-2xl px-4 py-3 transition-shadow duration-300",
            scrolled
              ? "shadow-[0_20px_50px_-28px_rgba(10,20,60,0.7)]"
              : "shadow-[0_8px_32px_-20px_rgba(10,20,60,0.4)]",
          )}
        >
          <div className="flex items-center gap-3">
            {/* Logo */}
            <a
              href="#home"
              className="relative rounded-full bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-2)]/20 px-4 py-2 text-sm font-semibold tracking-wide text-[var(--text-primary)] transition hover:from-[var(--accent)]/30 hover:to-[var(--accent-2)]/30"
            >
              <span className="relative z-10">TMN</span>
            </a>

            <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
              <NavItems links={links} activeSection={activeSection} />
            </nav>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--text-primary)] transition hover:scale-110 hover:border-[var(--accent)]/40 active:scale-95"
              aria-label="Toggle color mode"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  {theme === "dark" ? (
                    <SunMedium className="size-4" />
                  ) : (
                    <MoonStar className="size-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--text-primary)] transition hover:scale-110 active:scale-95 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-3 grid gap-1 rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] p-2 lg:hidden">
                  <NavItems
                    links={links}
                    activeSection={activeSection}
                    onClick={() => setMobileOpen(false)}
                  />
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </header>
  );
}
