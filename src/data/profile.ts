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
  name: "Tấn Minh Nguyễn",
  birthDate: "25/10/2004",
  hometown: "Quảng Ngãi",
  currentCity: "TP. Hồ Chí Minh",
  phone: "0794887283",
  university: "Đại học Công nghiệp TP. Hồ Chí Minh",
  studyPeriod: "2022 - 2026",
  focus: "Web/App Developer",
  tagline:
    "Sinh viên IT đang xây dựng sản phẩm số bằng web và mobile, tập trung vào trải nghiệm mượt, thực tế và dễ mở rộng.",
  intro:
    "Mình theo đuổi hướng phát triển full product: từ giao diện tới API, từ ý tưởng tới bản chạy được.",
  github: "https://github.com/minhnt2510",
  // Update email after creating your personal mailbox for this site.
  email: "youremail@example.com",
  // Update this path after adding your photo in /public/images.
  avatar: "",
  // Put your CV file at /public/cv/tan-minh-nguyen-cv.pdf and set cvReady: true.
  cvPath: "/cv/tan-minh-nguyen-cv.pdf",
  cvReady: false,
  aboutParagraphs: [
    "Mình là Tấn Minh, sinh viên IT đang học và phát triển từng ngày theo hướng Web/App Developer. Mình thích cảm giác biến một ý tưởng trên giấy thành sản phẩm chạy thực tế, có người dùng thật.",
    "Điểm mình dành nhiều thời gian là xây UI sạch, trải nghiệm mượt và kiến trúc đủ rõ để scale. Song song đó, mình cũng học backend và database để không chỉ làm được phần nhìn mà còn hiểu được phần lõi của hệ thống.",
  ],
  quickStats: [
    { label: "Hiện sống tại", value: "TP. Hồ Chí Minh" },
    { label: "Trường", value: "IUH - Đại học Công nghiệp TP.HCM" },
    { label: "Định hướng", value: "Web/App Developer" },
  ],
  personalSide: [
    "Đang nâng cấp tư duy frontend architecture để code dễ bảo trì hơn.",
    "Ưu tiên làm project thực tế thay vì chỉ học lý thuyết.",
    "Thường tự tối ưu spacing, typography và flow sử dụng trong UI.",
    "Muốn hiểu rõ hệ thống từ client, server tới data layer.",
  ],
};
