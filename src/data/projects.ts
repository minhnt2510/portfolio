export type ProjectItem = {
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string | null;
};

export const projects: ProjectItem[] = [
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
  {
    name: "NodeJS Twitter Social",
    description:
      "Backend social mini theo hướng Twitter, xử lý API và cấu trúc module phía server cho tính năng xã hội.",
    technologies: ["NodeJS", "ExpressJS", "MongoDB", "REST API"],
    githubUrl:
      "https://github.com/minhnt2510/Nodejs-Server/tree/main/Twitter_Social",
    demoUrl: null,
  },
];
