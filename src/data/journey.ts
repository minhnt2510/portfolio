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
    title: "Xây các project cá nhân trên web/mobile",
    description:
      "Phát triển nhiều project trên ReactJS, React Native, NodeJS để tăng kinh nghiệm triển khai end-to-end.",
    tags: ["React Native", "MongoDB", "SQL"],
  },
  {
    year: "Hiện tại",
    title: "Đào sâu hệ thống và khả năng sản phẩm",
    description:
      "Tiếp tục học backend, database và kiến trúc frontend để xây sản phẩm ổn định, mượt và có thể mở rộng lâu dài.",
    tags: ["Architecture", "Scalability", "Product Mindset"],
  },
];
