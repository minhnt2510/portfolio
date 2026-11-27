"use client";
let p: Promise<void> | null = null;
export function ensureFonts() {
  if (typeof document === "undefined") return Promise.resolve();
  if (!p) {
    p = Promise.all([
      document.fonts.load("700 74px 'Space Grotesk'"),
      document.fonts.load("500 22px 'JetBrains Mono'"),
      document.fonts.load("400 22px 'JetBrains Mono'"),
    ])
      .then(() => undefined)
      .catch(() => undefined);
  }
  return p;
}
