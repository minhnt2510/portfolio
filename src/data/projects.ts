export type ProjectItem = {
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string | null;
  featured?: boolean;
};

export const projects: ProjectItem[] = [
  {
    name: "Twitter Social (Full-Stack)",
    description:
      "Ứng dụng mạng xã hội full-stack tương tự Twitter/X — RESTful API mạnh mẽ với Express, JWT authentication, media upload lên AWS S3, WebSocket real-time, và CI/CD pipeline tự động hoá với Docker.",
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
    featured: true,
  },
  {
    name: "Vehicle Rental System (Microservices)",
    description:
      "Nền tảng cho thuê phương tiện P2P — kiến trúc microservices với API Gateway, RabbitMQ message queue, Redis caching, JWT auth, AWS S3 image storage và Docker Compose orchestration.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "Docker Compose",
      "JWT",
      "Microservices",
    ],
    githubUrl: "https://github.com/minhnt2510/vehicle-rental-system",
    demoUrl: null,
    featured: true,
  },
  {
    name: "ViVibe Clone (Text-to-Speech SaaS)",
    description:
      "Full-stack Text-to-Speech app — hệ thống JWT auth, credit management, project management, API key support, lịch sử chuyển đổi và giao diện React hiện đại.",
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
    featured: true,
  },
  {
    name: "ReactJS Shop",
    description:
      "Website bán hàng tập trung vào trải nghiệm mua sắm cơ bản, quản lý giỏ hàng và luồng tương tác rõ ràng.",
    technologies: ["ReactJS", "JavaScript", "CSS", "Routing"],
    githubUrl: "https://github.com/minhnt2510/Shopbanhang",
    demoUrl: null,
  },
  {
    name: "React Native Travel App",
    description:
      "Ứng dụng du lịch mobile với các màn hình khám phá địa điểm và bố cục tối ưu cho trải nghiệm cầm tay.",
    technologies: ["React Native", "Expo", "Navigation", "UI Components"],
    githubUrl: "https://github.com/minhnt2510/travel-project",
    demoUrl: null,
  },
  {
    name: "TypeScript TodoList",
    description:
      "Todo app sử dụng TypeScript để luyện typed state, quản lý tác vụ và cấu trúc code frontend rõ ràng.",
    technologies: ["TypeScript", "ReactJS", "State Management", "Component UI"],
    githubUrl: "https://github.com/minhnt2510/TodoList",
    demoUrl: null,
  },
];
