export type SkillItem = {
  name: string;
  familiarity: "Comfortable" | "Working Daily" | "Growing";
};

export type SkillGroup = {
  category:
    | "Frontend"
    | "Backend"
    | "Database"
    | "DevOps & Cloud"
    | "Tools & Testing"
    | "Mobile";
  skills: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "TypeScript / JavaScript", familiarity: "Working Daily" },
      { name: "ReactJS (Hooks, Context API)", familiarity: "Working Daily" },
      { name: "React Router V6", familiarity: "Working Daily" },
      { name: "TanStack React Query", familiarity: "Comfortable" },
      { name: "React Hook Form + Yup", familiarity: "Comfortable" },
      { name: "Tailwind CSS", familiarity: "Working Daily" },
      { name: "Vite", familiarity: "Comfortable" },
      { name: "Axios / Interceptors", familiarity: "Working Daily" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", familiarity: "Working Daily" },
      { name: "Express.js", familiarity: "Working Daily" },
      { name: "NestJS", familiarity: "Comfortable" },
      { name: "REST API Design", familiarity: "Working Daily" },
      { name: "JWT / OAuth 2.0", familiarity: "Comfortable" },
      { name: "Socket.IO / WebSocket", familiarity: "Comfortable" },
      { name: "Middleware & Guards", familiarity: "Comfortable" },
      { name: "Swagger / OpenAPI", familiarity: "Growing" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB + Mongoose", familiarity: "Working Daily" },
      { name: "MariaDB / MySQL", familiarity: "Comfortable" },
      { name: "Redis (Caching)", familiarity: "Growing" },
      { name: "Schema Design & Indexing", familiarity: "Comfortable" },
    ],
  },
  {
    category: "DevOps & Cloud",
    skills: [
      { name: "Docker + Docker Compose", familiarity: "Comfortable" },
      { name: "GitHub Actions (CI/CD)", familiarity: "Growing" },
      { name: "Cloudflare Pages / Workers", familiarity: "Comfortable" },
      { name: "AWS S3 (File Storage)", familiarity: "Growing" },
      { name: "RabbitMQ (Event Queue)", familiarity: "Growing" },
      { name: "Microservices Architecture", familiarity: "Comfortable" },
    ],
  },
  {
    category: "Tools & Testing",
    skills: [
      { name: "Git / GitHub", familiarity: "Working Daily" },
      { name: "Postman / REST Client", familiarity: "Working Daily" },
      { name: "Vitest + Testing Library", familiarity: "Growing" },
      { name: "GitHub Copilot / Cursor AI", familiarity: "Working Daily" },
      { name: "ESLint / Prettier", familiarity: "Comfortable" },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "React Native (Expo)", familiarity: "Comfortable" },
      { name: "Navigation (Expo Router)", familiarity: "Comfortable" },
      { name: "Cross-platform UI", familiarity: "Growing" },
    ],
  },
];
