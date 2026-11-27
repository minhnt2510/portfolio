// Missions = featured repositories from github.com/minhnt2510 (+ one local .NET project).
// Each card shows the repository's GitHub social preview image.

export type Mission = {
  code: string;
  name: string;
  repo: string | null; // GitHub repo name under minhnt2510 (null = not public yet)
  tagline: string;
  year: string;
  type: "Team" | "Personal" | "Academic";
  description: string;
  highlights: string[];
  tech: string[];
  demoUrl: string | null;
  hue: number;
};

export const GITHUB_USER = "minhnt2510";
export const repoUrl = (repo: string) => `https://github.com/${GITHUB_USER}/${repo}`;
export const repoCard = (repo: string) => `https://opengraph.githubassets.com/portfolio/${GITHUB_USER}/${repo}`;

export const missions: Mission[] = [
  {
    code: "S01",
    name: "ZConnect",
    repo: "zconnect",
    tagline: "A social network that talks back.",
    year: "2026",
    type: "Team",
    description:
      "Next-gen social platform built for the “New Technologies” course: 1-1 and group chat, a live feed, WebRTC group calls and a Gemini-powered sidekick — plus an admin dashboard with moderation and audit logs.",
    highlights: [
      "Socket.IO chat with reactions, replies & pinned messages",
      "WebRTC peer-to-peer voice / video, group calls",
      "Gemini via LangChain: chat, mood detection, smart replies, thread summaries",
      "Admin dashboard · moderation queue · audit logs",
    ],
    tech: ["React 19", "TypeScript", "Vite", "Tailwind 4", "shadcn/ui", "NestJS", "TypeORM", "MariaDB", "Socket.IO", "WebRTC", "Gemini", "LangChain"],
    demoUrl: "https://zconnect-me.pages.dev/",
    hue: 210,
  },
  {
    code: "S02",
    name: "Twitter Social",
    repo: "twitter-replica",
    tagline: "280 characters, production-grade plumbing.",
    year: "2025",
    type: "Personal",
    description:
      "An X/Twitter-style network used as a research playground for security, media pipelines and DevOps — Express API on Render, React client on Cloudflare Pages, all shipped by GitHub Actions.",
    highlights: [
      "Access / refresh / verify / reset JWT flow + Google OAuth 2.0",
      "Helmet, strict CORS, rate limiting against brute force",
      "Video upload → FFmpeg HLS streaming, images via Sharp → AWS S3",
      "Upstash Redis profile cache with auto-invalidation",
      "Vitest + RTL: 42 passing tests · Playwright e2e · Lighthouse CI",
    ],
    tech: ["Node.js", "Express", "MongoDB", "Redis", "AWS S3", "FFmpeg", "Socket.IO", "React", "Vite", "Docker", "GitHub Actions"],
    demoUrl: "https://twitter-social-client.pages.dev/",
    hue: 200,
  },
  {
    code: "S03",
    name: "Vehicle Rental",
    repo: "vehicle-rental-system",
    tagline: "Thirteen services, one smooth ride.",
    year: "2026",
    type: "Team",
    description:
      "Peer-to-peer car rental platform designed as real microservices: users, vehicles, rentals, contracts, payments, GPS tracking, inspections, disputes, reviews, notifications and stats — each with its own database, talking over RabbitMQ behind an API gateway.",
    highlights: [
      "Service-based + event-driven + layered architecture",
      "API gateway · config service · Redis cache · RabbitMQ events",
      "Bilingual (VI/EN) AI booking agent: intent detection, slot filling, smart ranking",
      "One-command Docker Compose environment",
    ],
    tech: ["Node.js", "Express", "MongoDB", "RabbitMQ", "Redis", "AWS S3", "Docker Compose", "React", "Vite", "Tailwind"],
    demoUrl: null,
    hue: 28,
  },
  {
    code: "S04",
    name: "GoShop",
    repo: "Shopbanhang",
    tagline: "E-commerce that remembers where you were.",
    year: "2025",
    type: "Personal",
    description:
      "Responsive storefront with URL-driven filters, sorting and pagination, a zoomable product gallery, cart & checkout and a full customer profile area — multilingual and SEO-aware.",
    highlights: [
      "Filter / sort / paginate synced to the URL",
      "Slider + hover-zoom gallery, rich-text product pages",
      "react-i18next, React Helmet SEO, Storybook components",
      "Vitest unit tests",
    ],
    tech: ["React", "TypeScript", "Vite", "TanStack Query", "React Hook Form", "HeadlessUI", "Tailwind", "i18next", "Storybook", "Vitest"],
    demoUrl: "https://goshopminhntd.vercel.app/",
    hue: 330,
  },
  {
    code: "S05",
    name: "Export Voice",
    repo: "export_voice",
    tagline: "Type it. Hear it. Bill it.",
    year: "2026",
    type: "Personal",
    description:
      "A ViVibe-style text-to-speech SaaS: projects, a sentence-split editor, voice / speed / pause controls, MP3 export, credits and a public API secured by hashed API keys.",
    highlights: [
      "Pluggable TTS providers: Google Cloud, Edge TTS, mock",
      "Credit ledger + generation history",
      "Public POST /api/public/tts with x-api-key",
    ],
    tech: ["React", "Vite", "Zustand", "Tailwind", "Node.js", "Express", "MongoDB", "JWT", "bcrypt"],
    demoUrl: "https://export-voice-web.tanminh.workers.dev/",
    hue: 280,
  },
  {
    code: "S06",
    name: "Travel App",
    repo: "travel-project",
    tagline: "Your next trip, in your pocket.",
    year: "2025",
    type: "Personal",
    description:
      "Mobile travel companion with tours, itineraries, bookings, reviews with pros & cons, wishlists and notifications — plus an admin web, all on a typed Express + MongoDB API.",
    highlights: ["Expo Router + NativeWind + Reanimated", "Zod-validated TypeScript API", "Booking & payment status flow", "Admin web panel"],
    tech: ["React Native", "Expo Router", "NativeWind", "Reanimated", "Express", "MongoDB", "Zod", "TypeScript"],
    demoUrl: "https://travel-project-rho.vercel.app",
    hue: 170,
  },
  {
    code: "S07",
    name: "ZChat Mobile",
    repo: "soccial-media-app",
    tagline: "The social feed, now in your hand.",
    year: "2026",
    type: "Team",
    description:
      "Cross-platform companion app for the social platform: OTP sign-in, feed, messaging, notifications, profiles and search, matching the web design system.",
    highlights: ["OTP authentication", "Feed · chat · notifications", "EAS Android builds"],
    tech: ["React Native", "Expo", "NativeWind", "TypeScript"],
    demoUrl: null,
    hue: 225,
  },
  {
    code: "S08",
    name: "MyPMS API",
    repo: null,
    tagline: "Hotel rooms, clean architecture.",
    year: "2026",
    type: "Personal",
    description:
      "A hotel property-management backend in ASP.NET Core 8, split into Domain / Application / Infrastructure / API layers — room management with paginated queries, auth in progress.",
    highlights: ["4-layer Clean Architecture", "Room CRUD with pagination", "Login / auth — in progress"],
    tech: ["C#", ".NET 8", "ASP.NET Core Web API", "Clean Architecture", "REST"],
    demoUrl: null,
    hue: 265,
  },
  {
    code: "S09",
    name: "Architecture Lab",
    repo: "KienTrucVaThietKePhanMem",
    tagline: "Boxes, arrows and the reasons behind them.",
    year: "2026",
    type: "Academic",
    description:
      "Software Architecture & Design coursework: layered and microkernel architectures, UML, design patterns, a movie-booking system and Redis experiments.",
    highlights: ["Layered vs. microkernel designs", "UML & design patterns", "Movie-booking case study · Redis basics"],
    tech: ["TypeScript", "UML", "Design Patterns", "Redis", "Docker"],
    demoUrl: null,
    hue: 45,
  },
];

/** Smaller repos shown in the "B-sides" shelf. */
export const bSides = [
  { repo: "React_native", lang: "TypeScript", text: "University course labs for mobile development with React Native." },
  { repo: "TodoList", lang: "TypeScript", text: "Task manager practice app built with React + TypeScript." },
  { repo: "Javascript_Beginner", lang: "JavaScript", text: "Core JavaScript fundamentals written up for fellow students." },
  { repo: "portfolio", lang: "TypeScript", text: "The previous version of this very website." },
];
