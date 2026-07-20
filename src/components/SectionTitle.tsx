import clsx from "clsx";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionTitleProps) {
  return (
    <header className={clsx("space-y-4", align === "center" && "text-center")}>
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-gradient-to-r from-[var(--accent)]/10 to-[var(--accent-2)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]">
        <span className="inline-flex gap-1">
          <span className="size-1.5 rounded-full bg-[var(--accent)]" />
          <span className="size-1.5 rounded-full bg-[var(--accent-2)]" />
        </span>
        <span className="text-[var(--text-muted)]">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl leading-tight font-bold md:text-4xl">
        <span className="bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
          {title}
        </span>
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      )}
    </header>
  );
}
