export type Level = "Daily driver" | "Confident" | "Leveling up";

export type Arsenal = {
  category: string;
  icon: string;
  blurb: string;
  skills: { name: string; level: Level }[];
};

export const arsenal: Arsenal[] = [
  {
    category: "Frontend",
    icon: "◐",
    blurb: "Interfaces that feel instant.",
    skills: [
      { name: "TypeScript / JavaScript", level: "Daily driver" },
      { name: "React (Hooks, Context)", level: "Daily driver" },
      { name: "Next.js", level: "Confident" },
      { name: "Tailwind CSS", level: "Daily driver" },
      { name: "TanStack Query", level: "Confident" },
      { name: "React Hook Form + Yup", level: "Confident" },
      { name: "Three.js / R3F", level: "Leveling up" },
    ],
  },
  {
    category: "Backend",
    icon: "⌘",
    blurb: "APIs with clear contracts.",
    skills: [
      { name: "Node.js / Express", level: "Daily driver" },
      { name: "NestJS", level: "Confident" },
      { name: "REST API design", level: "Daily driver" },
      { name: "JWT / OAuth 2.0", level: "Confident" },
      { name: "Socket.IO / WebSocket", level: "Confident" },
      { name: "Swagger / OpenAPI", level: "Leveling up" },
    ],
  },
  {
    category: ".NET",
    icon: "◈",
    blurb: "Typed APIs, layered by design.",
    skills: [
      { name: "C#", level: "Confident" },
      { name: "ASP.NET Core 8 Web API", level: "Confident" },
      { name: "Clean Architecture (Domain / Application / Infrastructure / API)", level: "Confident" },
      { name: "LINQ & pagination patterns", level: "Leveling up" },
    ],
  },
  {
    category: "Data",
    icon: "◆",
    blurb: "Schemas that age well.",
    skills: [
      { name: "MongoDB + Mongoose", level: "Daily driver" },
      { name: "MySQL / MariaDB", level: "Confident" },
      { name: "Redis caching (Upstash)", level: "Leveling up" },
      { name: "Schema design & indexing", level: "Confident" },
    ],
  },
  {
    category: "DevOps & Cloud",
    icon: "▲",
    blurb: "Works on every machine.",
    skills: [
      { name: "Docker + Compose", level: "Confident" },
      { name: "GitHub Actions CI/CD", level: "Leveling up" },
      { name: "Cloudflare Pages / Workers", level: "Confident" },
      { name: "AWS S3", level: "Leveling up" },
      { name: "Render · Vercel deploys", level: "Confident" },
      { name: "RabbitMQ", level: "Leveling up" },
    ],
  },
  {
    category: "Mobile & Tools",
    icon: "✦",
    blurb: "Everything else in the belt.",
    skills: [
      { name: "React Native (Expo)", level: "Confident" },
      { name: "Git / GitHub", level: "Daily driver" },
      { name: "Postman", level: "Daily driver" },
      { name: "Vitest + Testing Library", level: "Leveling up" },
      { name: "Playwright e2e", level: "Leveling up" },
      { name: "Copilot / Cursor AI", level: "Daily driver" },
    ],
  },
];

// Words orbiting inside the 3D tech sphere.
export const sphereWords = [
  "React", "TypeScript", "Next.js", "Node.js", "NestJS", "Express", "MongoDB", "MySQL", "Redis",
  "Docker", "RabbitMQ", "Socket.IO", "WebRTC", "Tailwind", "Vite", "AWS S3", "Cloudflare", "JWT",
  "OAuth 2.0", "React Native", "Expo", "Git", "CI/CD", "Zod", "TanStack", "Vitest", "Three.js", "LangChain",
  "Gemini", "REST", "Postman", "TypeORM", "C#", ".NET 8", "ASP.NET Core", "FFmpeg", "Storybook",
];
