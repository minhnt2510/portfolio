// ─────────────────────────────────────────────────────────────
//  All site content lives in this folder. Edit freely.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Nguyen Tan Minh",
  firstName: "TAN MINH",
  lastName: "NGUYEN",
  handle: "minhnt2510",
  heroAlias: "CAPTAIN FULLSTACK",
  role: "Full-Stack Developer",
  roles: ["Full-Stack Developer", "UI Craftsman", "API Builder · Node & .NET", "Real-time Systems Tinkerer"],
  tagline: "From pixel to production — I care about both ends and every layer in between.",
  motto: "A developer, not just a coder.",
  born: "Oct 25, 2004",
  hometown: "Quang Ngai, Vietnam",
  basedIn: "Ho Chi Minh City, Vietnam",
  phone: "+84 867 115 183",
  email: "tanminh.office183@gmail.com",
  github: "https://github.com/minhnt2510",
  linkedin: "https://linkedin.com/in/1000kgminh",
  website: "https://tanminh.pages.dev",
  avatar: "/images/avatar-card.jpg",
  avatarHero: "/images/avatar-hero.jpg",
  cvPath: null as string | null, // set to "/cv.pdf" (file in /public) when the new CV is ready
  cvStatus: "CV is being updated",
  availability: "Open to internships & junior full-stack roles",
};

// Page-view counter: real visits are added on top of this starting number.
export const views = { base: 248, namespace: "tanminh-portfolio", key: "views" };

export const navLinks = [
  { id: "origin", label: "Origin" },
  { id: "missions", label: "Missions" },
  { id: "timeline", label: "Timeline" },
  { id: "arsenal", label: "Arsenal" },
  { id: "academy", label: "Academy" },
  { id: "signal", label: "Contact" },
];

export const origin = {
  eyebrow: "CHAPTER 01 — ORIGIN STORY",
  headline: ["Every hero has", "a first commit."],
  paragraphs: [
    "Mine was written in a dorm room in Ho Chi Minh City, somewhere between a data-structures assignment and a stubborn CSS bug that refused to center. I'm Tan Minh — a final-year Software Engineering student at the Industrial University of HCMC, raised in Quang Ngai and slowly turning ideas on paper into products that real people open every day.",
    "I don't pick sides between frontend and backend. I like crafting interfaces that feel effortless in React, then going one floor down to design the APIs, queues and databases that keep them honest. Lately I've also been writing ASP.NET Core APIs in C# with a clean, layered architecture. Docker, RabbitMQ, Redis, JWT and OAuth are the tools in my belt; shipping something that actually runs is the mission.",
  ],
  stats: [
    { value: "13", label: "public repos on GitHub" },
    { value: "5", label: "live demos online" },
    { value: "4", label: "years writing code" },
    { value: "∞", label: "cups of cà phê sữa đá" },
  ],
  powers: [
    { title: "Pixel Vision", text: "Spots a 2px misalignment from across the room. Obsessed with spacing, type and motion." },
    { title: "API Telepathy", text: "Designs REST contracts the frontend can read without asking twice." },
    { title: "Real-time Reflexes", text: "Socket.IO, WebRTC and event queues — when data needs to move now." },
    { title: "Container Shield", text: "Docker Compose, CI/CD and cloud deploys so it works on every machine, not just mine." },
  ],
};

export const statement = {
  lineA: "DESIGN • BUILD • SHIP • SCALE • REPEAT •",
  lineB: "REACT • NESTJS • NODE • DOCKER • REDIS • RABBITMQ •",
  words: ["FROM", "PIXEL", "TO", "PRODUCTION."],
};

export const education = {
  school: "Industrial University of Ho Chi Minh City (IUH)",
  major: "B.Eng. Software Engineering",
  period: "2022 — 2026",
  notes: [
    "Core: algorithms, data structures, databases, OOP, software architecture.",
    "Capstone focus: full-stack social platform with real-time messaging and an AI assistant.",
    "English: VSTEP B1 — comfortable reading docs, RFCs and GitHub issues all day.",
  ],
};

export const traits = [
  "Learns by shipping — side projects over slide decks.",
  "Tunes spacing and typography until the UI breathes.",
  "Wants to understand the whole path: client → server → data layer.",
  "Calm under deadlines, loud about code reviews.",
];
