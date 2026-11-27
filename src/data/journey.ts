export type Episode = {
  year: string;
  episode: string;
  title: string;
  text: string;
  tags: string[];
};

export const journey: Episode[] = [
  {
    year: "2022",
    episode: "EP. 01",
    title: "The Awakening",
    text: "Enrolled at IUH and met algorithms, data structures and the humbling art of debugging at 2 a.m. The foundation everything else stands on.",
    tags: ["University", "Foundations", "C / Java"],
  },
  {
    year: "2023",
    episode: "EP. 02",
    title: "Discovering the Interface",
    text: "Fell for React. Learned to think in components, to design for every screen size and to sweat the small details users feel but never name.",
    tags: ["ReactJS", "Responsive UI", "UX basics"],
  },
  {
    year: "2024",
    episode: "EP. 03",
    title: "Crossing to the Server Side",
    text: "Picked up Node.js and TypeScript, started writing my own APIs and discovered that strong types make future-me much happier.",
    tags: ["Node.js", "TypeScript", "REST API"],
  },
  {
    year: "2025",
    episode: "EP. 04",
    title: "Systems at Scale",
    text: "Split monoliths into services talking over RabbitMQ, cached with Redis, shipped in Docker Compose and deployed through CI/CD with S3 and hardened JWT auth.",
    tags: ["Microservices", "Docker", "RabbitMQ", "Redis", "CI/CD"],
  },
  {
    year: "2026",
    episode: "EP. 05",
    title: "Into Production",
    text: "Shipping real full-stack products — ZConnect, Vehicle Rental, Export Voice — on Cloudflare Pages, Workers and Render, and adding a second backend language: C# with ASP.NET Core 8.",
    tags: ["Full-stack", "Cloud", "Production", ".NET 8"],
  },
];
