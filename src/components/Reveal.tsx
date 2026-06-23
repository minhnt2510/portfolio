import type { PropsWithChildren } from "react";
import { motion } from "framer-motion";

type RevealProps = PropsWithChildren<{
  delay?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
}>;

export function Reveal({
  children,
  delay = 0,
  className,
  direction = "up",
  distance = 28,
}: RevealProps) {
  const initial =
    direction === "none"
      ? { opacity: 0 }
      : direction === "up"
        ? { opacity: 0, y: distance }
        : direction === "down"
          ? { opacity: 0, y: -distance }
          : direction === "left"
            ? { opacity: 0, x: distance }
            : { opacity: 0, x: -distance };

  const animate =
    direction === "none"
      ? { opacity: 1 }
      : direction === "left" || direction === "right"
        ? { opacity: 1, x: 0 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
