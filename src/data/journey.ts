export type JourneyItem = {
  year: string;
  title: string;
  description: string;
  tags: string[];
};

export const journey: JourneyItem[] = [
  {
    year: "2022",
    title: "Bắt đầu tại Đại học Công nghiệp TP.HCM",
    description:
      "Mở hành trình chuyên sâu CNTT, xây nền tảng thuật toán, cấu trúc dữ liệu và tư duy giải quyết vấn đề.",
    tags: ["University Start", "Foundations"],
  },
  {
    year: "2023",
    title: "Tiếp cận ReactJS & xây UI thực tế",
    description:
      "Tập trung vào component-driven UI, responsive design và tối ưu trải nghiệm người dùng trên web.",
    tags: ["ReactJS", "UI/UX Basics"],
  },
  {
    year: "2024",
    title: "Mở rộng sang NodeJS và TypeScript",
    description:
      "Bắt đầu kết hợp frontend + backend, làm API, typing rõ ràng hơn và tổ chức code tốt hơn cho dự án cá nhân.",
    tags: ["NodeJS", "TypeScript", "REST API"],
  },
  {
    year: "2025",
    title: "Microservices, Docker & DevOps",
    description:
      "Xây dựng hệ thống microservices với RabbitMQ, Redis, Docker Compose. Triển khai CI/CD pipeline và làm việc với AWS S3, JWT auth nâng cao.",
    tags: ["Microservices", "Docker", "RabbitMQ", "Redis", "CI/CD"],
  },
  {
    year: "2026",
    title: "Full-stack products & Cloud deployment",
    description:
      "Hoàn thiện nhiều sản phẩm full-stack: Twitter Social, Vehicle Rental, ViVibe Clone. Deploy production trên Cloudflare Pages, Workers và tối ưu quy trình DevOps.",
    tags: ["Full-Stack", "Cloud", "Production", "SaaS"],
  },
];
