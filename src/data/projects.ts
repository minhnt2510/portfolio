export type ProjectItem = {
  name: string;
  year: string;
  type: "Team" | "Personal" | "Academic";
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string | null;
  featured?: boolean;
};

export const projects: ProjectItem[] = [
  {
    name: "ZChat — Social Networking Platform",
    year: "2026",
    type: "Team",
    description:
      "Nền tảng mạng xã hội đa nền tảng (web + mobile + backend) với realtime messaging qua Socket.IO, AI features (tóm tắt hội thoại, dịch thuật, smart reply) dùng Gemini API, authentication flow và feed/friend system.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "React Native Expo",
      "NestJS",
      "Socket.IO",
      "MariaDB",
      "MongoDB",
      "JWT",
      "Gemini API",
    ],
    githubUrl: "https://github.com/new-technology-team",
    demoUrl: null,
    featured: true,
  },
  {
    name: "Vehicle Rental System",
    year: "2026",
    type: "Personal",
    description:
      "Website cho thuê phương tiện P2P full-stack — giao diện cho thuê xe, quản lý xe, thanh toán, đánh giá và profile. Tích hợp REST API với Axios, role-based routing, Docker Compose và JWT auth.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Docker",
      "JWT",
    ],
    githubUrl: "https://github.com/minhnt2510/vehicle-rental-system",
    demoUrl: null,
    featured: true,
  },
  {
    name: "GoShop — E-commerce App",
    year: "2025",
    type: "Personal",
    description:
      "Ứng dụng thương mại điện tử responsive với tìm kiếm, lọc, phân trang URL-based, JWT auth, protected routes, giỏ hàng, checkout và TanStack React Query cho server-state management.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "React Router",
      "Axios",
      "React Hook Form",
      "Yup",
      "Vitest",
    ],
    githubUrl: "https://github.com/minhnt2510/Shopbanhang",
    demoUrl: "https://goshopminhntd.vercel.app",
    featured: true,
  },
  {
    name: "Twitter Social (Full-Stack)",
    year: "2025",
    type: "Personal",
    description:
      "Ứng dụng mạng xã hội full-stack tương tự Twitter/X — RESTful API với Express, JWT auth, media upload lên AWS S3, WebSocket realtime và CI/CD pipeline tự động hoá với Docker.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "Docker",
      "CI/CD",
      "JWT",
      "AWS S3",
      "WebSocket",
    ],
    githubUrl: "https://github.com/minhnt2510/Nodejs-Server",
    demoUrl: "https://twitter-social-client.pages.dev/",
    featured: false,
  },
  {
    name: "ViVibe Clone (Text-to-Speech SaaS)",
    year: "2025",
    type: "Personal",
    description:
      "Full-stack Text-to-Speech app — JWT auth, credit management, project management, API key support, lịch sử chuyển đổi và giao diện React hiện đại.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Vite",
      "REST API",
    ],
    githubUrl: "https://github.com/minhnt2510/export_voice",
    demoUrl: "https://export-voice-web.tanminh.workers.dev/",
    featured: false,
  },
  {
    name: "React Native Travel App",
    year: "2024",
    type: "Personal",
    description:
      "Ứng dụng du lịch mobile với các màn hình khám phá địa điểm, navigation stack và bố cục tối ưu cho trải nghiệm cầm tay.",
    technologies: ["React Native", "Expo", "Navigation", "UI Components"],
    githubUrl: "https://github.com/minhnt2510/travel-project",
    demoUrl: null,
    featured: false,
  },
];
