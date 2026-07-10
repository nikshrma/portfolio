export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    description: "Primary tools of thought",
    skills: ["TypeScript", "JavaScript", "Go", "C++", "SQL"],
  },
  {
    category: "Backend",
    description: "Where the interesting problems live",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "WebSockets",
      "POSIX Sockets",
      "Multithreading",
    ],
  },
  {
    category: "Databases",
    description: "Persistence and state management",
    skills: ["PostgreSQL", "MongoDB", "Prisma", "Redis"],
  },
  {
    category: "Infrastructure",
    description: "The environment software runs in",
    skills: ["Docker", "Linux", "Nginx", "AWS", "GitHub Actions"],
  },
  {
    category: "Monitoring",
    description: "Making systems observable and reliable",
    skills: ["Prometheus", "Grafana", "Loki"],
  },
  {
    category: "Performance & Profiling",
    description: "Measuring the results",
    skills: ["k6", "pprof", "Clinic.js"],
  },
  {
    category: "Frontend",
    description: "When the interface matters",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Currently Exploring",
    description: "The frontier of current learning",
    skills: ["Kafka", "Kubernetes", "System Design"],
  },
];
