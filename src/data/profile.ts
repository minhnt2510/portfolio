export type NavItem = {
  id: string;
  label: string;
};

export type QuickStat = {
  label: string;
  value: string;
};

export type ProfileData = {
  name: string;
  birthDate: string;
  hometown: string;
  currentCity: string;
  phone: string;
  university: string;
  studyPeriod: string;
  focus: string;
  tagline: string;
  intro: string;
  github: string;
  linkedin: string;
  portfolio: string;
  location: string;
  email: string;
  avatar: string;
  cvPath: string;
  cvReady: boolean;
  aboutParagraphs: string[];
  quickStats: QuickStat[];
  personalSide: string[];
};

export const navLinks: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "fun-facts", label: "Personal Side" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

export const profile: ProfileData = {
  name: "Nguyễn Tấn Minh",
  birthDate: "25/10/2004",
  hometown: "Quảng Ngãi",
  currentCity: "TP. Hồ Chí Minh",
  phone: "+84 867 115 183",
  university: "Đại học Công nghiệp TP. Hồ Chí Minh",
  studyPeriod: "2022 - 2026",
  focus: "Full-Stack Web Developer",
  tagline:
    "Full-stack developer xây dựng hệ thống web từ frontend đến backend, microservices, CI/CD và cloud deployment.",
  intro:
    "Mình theo đuổi hướng phát triển full product: từ giao diện tới API, từ monolith tới microservices, từ ý tưởng tới production.",
  github: "https://github.com/minhnt2510",
  linkedin: "https://linkedin.com/in/1000kgminh",
  portfolio: "https://tanminh.pages.dev",
  location: "Ho Chi Minh City, Vietnam",
  // Update email after creating your personal mailbox for this site.
  email: "tanminh.office183@gmail.com",
  // Update this path after adding your photo in /public/images.
  avatar: "/images/avatar.jpg",
  // Current CV is stored in /public/images/tan-minh-nguyen-cv.pdf.
  cvPath: "/images/tan-minh-nguyen-cv.pdf",
  cvReady: false,
  aboutParagraphs: [
    "Mình là Tấn Minh, sinh viên IT năm cuối đang phát triển theo hướng Full-Stack Web Developer. Mình thích cảm giác biến một ý tưởng trên giấy thành sản phẩm chạy thực tế, có người dùng thật.",
    "Điểm mình dành nhiều thời gian là xây UI sạch với React, kiến trúc backend rõ ràng với Node.js/Express, và tổ chức hệ thống microservices với Docker, RabbitMQ và Redis. Mình cũng đã triển khai CI/CD pipeline và làm việc với AWS S3, JWT authentication, OAuth 2.0.",
  ],
  quickStats: [
    { label: "Hiện sống tại", value: "Ho Chi Minh City, Vietnam" },
    { label: "Trường", value: "IUH - Đại học Công nghiệp TP.HCM" },
    { label: "Định hướng", value: "Full-Stack Web Developer" },
  ],
  personalSide: [
    "Đang nâng cấp tư duy frontend architecture để code dễ bảo trì hơn.",
    "Ưu tiên làm project thực tế thay vì chỉ học lý thuyết.",
    "Thường tự tối ưu spacing, typography và flow sử dụng trong UI.",
    "Muốn hiểu rõ hệ thống từ client, server tới data layer.",
  ],
};
