export type Project = {
  title: string;
  slug: string;
  featured: boolean;
  github: string;
  liveUrl: string;
  image: string;
  description: string;
  highlights: string[];
  tech: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const profile = {
  name: "Nikhil Sharma",
  username: "nikshrma",
  website: "nikshrma.dev",
  role: "Full Stack Developer | Backend Engineer",
  tagline: "Building scalable web applications and distributed systems.",
  description:
    "Computer Science student passionate about building scalable web applications, distributed systems and modern backend infrastructure.",
  github: "https://github.com/nikshrma",
  githubLabel: "github.com/nikshrma",
  linkedin: "https://www.linkedin.com/in/nikhil-sharma-4a1a57350/",
  linkedinLabel: "LinkedIn",
  email: "nikshrma2006@gmail.com",
  emailHref: "mailto:nikshrma2006@gmail.com",
  resumeDownload: "/resume/nikhil-sharma-resume.pdf",
  resumeView: "/resume/nikhil-sharma-resume.pdf",
} as const;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact & Resume", href: "#contact" },
] as const;

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Go", "C++", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind"],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "WebSockets",
      "REST",
      "POSIX Sockets",
      "Multithreading",
    ],
  },
  {
    title: "Database",
    skills: ["PostgreSQL", "MongoDB", "Prisma", "Redis"],
  },
  {
    title: "Infrastructure",
    skills: ["Docker", "Nginx", "Linux", "AWS", "GitHub Actions"],
  },
  {
    title: "Exploring",
    skills: ["Kafka", "Kubernetes", "System Design"],
  },
];

export const projects: Project[] = [
  {
    title: "Relay",
    slug: "relay",
    featured: true,
    github: "https://github.com/nikshrma/relay",
    liveUrl: "https://relay.nikshrma.dev",
    image: "/projects/relay.svg",
    description:
      "A real-time chat platform built from scratch using native WebSockets, PostgreSQL, and Express. Built to understand how modern messaging systems work under the hood without relying on Socket.IO or managed real-time services.",
    highlights: [
      "Native WebSocket architecture using the ws library",
      "JWT authentication via httpOnly cookies",
      "Dual-protocol design using REST + WebSockets",
      "Persistent message storage with PostgreSQL and Prisma",
      "Real-time message delivery with connection management",
      "Foundation for future Redis and distributed scaling",
    ],
    tech: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "WebSockets",
      "JWT",
      "Docker",
    ],
  },
  {
    title: "Ariadne",
    slug: "ariadne",
    featured: true,
    github: "https://github.com/nikshrma/ariadne",
    liveUrl: "#",
    image: "/projects/ariadne.svg",
    description:
      "An Express-inspired HTTP framework built from scratch in Modern C++ — raw POSIX sockets, manual HTTP/1.1 parsing, and a hand-rolled thread pool, with no external networking libraries.",
    highlights: [
      "Manual HTTP/1.1 request parsing, routing, and response generation over raw POSIX sockets",
      "Thread pool-based request processing using std::thread, mutexes, and condition variables",
      "Extensible middleware pipeline with chained handlers and a fluent response API",
      "Dynamic routing with parameterized routes (e.g. /users/:id) and Content-Length-based body parsing",
    ],
    tech: ["C++", "POSIX Sockets", "Multithreading"],
  },
  {
    title: "Wallet System",
    slug: "wallet-system",
    featured: true,
    github: "https://github.com/nikshrma/wallet-system",
    liveUrl: "#",
    image: "/projects/wallet-system.svg",
    description:
      "A full-stack digital wallet platform built as a TurboRepo monorepo. Designed to explore transaction safety, authentication, CI/CD pipelines, Docker-based deployments, webhook processing, and scalable application architecture.",
    highlights: [
      "P2P money transfer engine with database consistency guarantees",
      "Dedicated webhook service for bank transaction processing",
      "Secure authentication using NextAuth",
      "TurboRepo monorepo with shared packages and types",
      "Automated CI/CD using GitHub Actions",
      "Containerized deployment workflow with Docker and EC2",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Express",
      "TurboRepo",
      "Docker",
      "GitHub Actions",
      "NextAuth",
    ],
  },
  {
    title: "Medium Clone",
    slug: "medium-clone",
    featured: false,
    github: "https://github.com/nikshrma/medium",
    liveUrl: "#",
    image: "/projects/medium.svg",
    description:
      "A full-stack publishing platform inspired by Medium, featuring a TypeScript backend, PostgreSQL persistence, JWT authentication, and a shared validation package published to npm.",
    highlights: [
      "REST API built with Express and TypeScript",
      "JWT-based authentication and authorization",
      "Shared Zod schema package published to npm",
      "Dockerized frontend and backend services",
      "PostgreSQL data persistence with Prisma ORM",
      "End-to-end type safety across the stack",
    ],
    tech: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Docker",
      "Zod",
    ],
  },
];
