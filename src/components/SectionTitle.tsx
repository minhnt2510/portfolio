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
    <header className={clsx("space-y-3", align === "center" && "text-center")}>
      <p className="inline-flex rounded-full border border-[var(--surface-border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl leading-tight font-bold text-[var(--text-primary)] md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      )}
    </header>
  );
}
