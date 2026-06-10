import { FolderGit2, Globe, Link2 } from "lucide-react";
import type { ProfileData } from "@/data/profile";

type FooterProps = {
  profile: ProfileData;
};

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[var(--surface-border)] py-8">
      <div className="section-wrap flex flex-col items-center justify-between gap-4 text-center text-sm text-[var(--text-dim)] md:flex-row md:text-left">
        <p>
          © {new Date().getFullYear()} {profile.name}. Building in public, one commit
          at a time.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
            aria-label="GitHub"
          >
            <FolderGit2 className="size-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
            aria-label="LinkedIn"
          >
            <Link2 className="size-4" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a
            href={profile.portfolio}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
            aria-label="Portfolio"
          >
            <Globe className="size-4" />
            <span className="hidden sm:inline">Portfolio</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
