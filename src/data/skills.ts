export type SkillItem = {
  name: string;
  familiarity: "Comfortable" | "Working Daily" | "Growing";
};

export type SkillGroup = {
  category:
    | "Frontend"
    | "Backend"
    | "Database"
    | "DevOps"
    | "Cloud & Tools"
    | "Mobile";
  skills: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "TypeScript / JavaScript", familiarity: "Working Daily" },
      { name: "ReactJS (Hooks, Context API)", familiarity: "Working Daily" },
      { name: "React Router V6", familiarity: "Comfortable" },
      { name: "React Query", familiarity: "Comfortable" },
      { name: "Tailwind CSS", familiarity: "Working Daily" },
      { name: "Vite", familiarity: "Comfortable" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", familiarity: "Working Daily" },
      { name: "Express.js", familiarity: "Working Daily" },
      { name: "REST API", familiarity: "Comfortable" },
      { name: "JWT / OAuth 2.0", familiarity: "Comfortable" },
      { name: "Middleware", familiarity: "Comfortable" },
      { name: "WebSocket", familiarity: "Growing" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", familiarity: "Working Daily" },
      { name: "Mongoose", familiarity: "Comfortable" },
      { name: "Redis", familiarity: "Growing" },
      { name: "MongoDB Design", familiarity: "Comfortable" },
    ],
  },
  {
    category: "DevOps",
    skills: [
      { name: "Docker", familiarity: "Comfortable" },
      { name: "Docker Compose", familiarity: "Comfortable" },
      { name: "Basic CI/CD", familiarity: "Growing" },
      { name: "Swagger", familiarity: "Growing" },
    ],
  },
  {
    category: "Cloud & Tools",
    skills: [
      { name: "RabbitMQ", familiarity: "Growing" },
      { name: "AWS S3", familiarity: "Growing" },
      { name: "Git / GitHub", familiarity: "Working Daily" },
      { name: "Postman", familiarity: "Comfortable" },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "React Native", familiarity: "Comfortable" },
      { name: "Expo", familiarity: "Comfortable" },
    ],
  },
];
