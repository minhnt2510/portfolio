import { Lightbulb, Puzzle, ScanEye, WandSparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { MagneticCard } from "@/components/Effects";

type FunFactsProps = {
  id: string;
  items: string[];
};

const icons = [
  <WandSparkles key="spark" className="size-4" />,
  <Puzzle key="puzzle" className="size-4" />,
  <ScanEye key="scan" className="size-4" />,
  <Lightbulb key="idea" className="size-4" />,
];

export function FunFacts({ id, items }: FunFactsProps) {
  return (
    <section id={id} className="section-pad">
      <div className="section-wrap space-y-10">
        <Reveal>
          <SectionTitle
            eyebrow="Personal Side"
            title="Một chút về cách mình học và làm"
            description="Section này nhẹ nhàng hơn để giữ cá tính riêng, bạn có thể sửa nhanh theo style cá nhân."
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {items.map((fact, index) => (
            <Reveal key={fact} delay={index * 0.05}>
              <MagneticCard className="glass h-full rounded-2xl p-5">
                <div className="inline-flex size-9 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface-muted)] text-[var(--accent)]">
                  {icons[index % icons.length]}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                  {fact}
                </p>
              </MagneticCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
