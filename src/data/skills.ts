export type SkillItem = {
  name: string;
  familiarity: "Comfortable" | "Working Daily" | "Growing";
};

export type SkillGroup = {
  category: "Frontend" | "Backend" | "Database" | "Mobile" | "Tools";
  skills: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "ReactJS", familiarity: "Working Daily" },
      { name: "TypeScript", familiarity: "Working Daily" },
      { name: "Responsive Design", familiarity: "Comfortable" },
      { name: "Frontend Architecture", familiarity: "Growing" },
      { name: "Basic UI/UX", familiarity: "Comfortable" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "NodeJS", familiarity: "Working Daily" },
      { name: "REST API", familiarity: "Comfortable" },
      { name: "ExpressJS", familiarity: "Comfortable" },
      { name: "Authentication Basics", familiarity: "Growing" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", familiarity: "Comfortable" },
      { name: "SQL", familiarity: "Comfortable" },
      { name: "Schema Design Basics", familiarity: "Growing" },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "React Native", familiarity: "Comfortable" },
      { name: "Expo", familiarity: "Comfortable" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git/GitHub", familiarity: "Working Daily" },
      { name: "Postman", familiarity: "Comfortable" },
      { name: "Figma (Basic)", familiarity: "Growing" },
    ],
  },
];
