import { useState } from "react";
import clsx from "clsx";
import { Menu, MoonStar, SunMedium, X } from "lucide-react";
import { motion } from "framer-motion";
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
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 -z-10 rounded-full bg-[var(--accent)] shadow-[0_8px_22px_-10px_rgba(80,121,255,0.85)]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div className="glass rounded-2xl px-4 py-3 shadow-[0_16px_45px_-28px_rgba(15,23,42,0.65)]">
          <div className="flex items-center gap-3">
            <a
              href="#home"
              className="rounded-full bg-[var(--surface-muted)] px-4 py-2 text-sm font-semibold tracking-wide text-[var(--text-primary)]"
            >
              TMN
            </a>

            <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
              <NavItems links={links} activeSection={activeSection} />
            </nav>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--text-primary)] transition hover:scale-105"
              aria-label="Toggle color mode"
            >
              {theme === "dark" ? (
                <SunMedium className="size-4" />
              ) : (
                <MoonStar className="size-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--text-primary)] transition hover:scale-105 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>

          {mobileOpen && (
            <nav className="mt-4 grid gap-1 rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] p-2 lg:hidden">
              <NavItems
                links={links}
                activeSection={activeSection}
                onClick={() => setMobileOpen(false)}
              />
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
