import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";

export const metadata: Metadata = {
  title: "Nguyen Tan Minh — Full-Stack Developer",
  description:
    "Nguyen Tan Minh (minhnt2510) — full-stack developer from Ho Chi Minh City building React interfaces, Node/NestJS APIs and real-time systems. From pixel to production.",
};

export const viewport: Viewport = {
  themeColor: "#04050a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark antialiased">
      <body>{children}</body>
    </html>
  );
}
