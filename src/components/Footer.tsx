import type { ProfileData } from "@/data/profile";

type FooterProps = {
  profile: ProfileData;
};

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[var(--surface-border)] py-8">
      <div className="section-wrap flex flex-col items-center justify-between gap-3 text-center text-sm text-[var(--text-dim)] md:flex-row md:text-left">
        <p>
          © {new Date().getFullYear()} {profile.name}. Building in public, one commit
          at a time.
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
        >
          github.com/minhnt2510
        </a>
      </div>
    </footer>
  );
}
