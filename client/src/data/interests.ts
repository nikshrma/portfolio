export interface Interest {
  name: string;
  description: string;
}

export const interests: Interest[] = [
  {
    name: "Concurrent Systems",
    description:
      "Thread safety, lock-free data structures, and the memory models that make them possible.",
  },
  // {
  //   name: "Distributed Systems",
  //   description:
  //     "Consensus algorithms, eventual consistency, and the fundamental tradeoffs in CAP theorem.",
  // },
  {
    name: "Backend Infrastructure",
    description:
      "How services are deployed, scaled, and kept observable in production environments.",
  },
  {
    name: "Networking",
    description:
      "TCP/IP internals, HTTP semantics, WebSocket protocols, and socket programming.",
  },
  {
    name: "System Design",
    description:
      "Architectural patterns for building systems that remain correct and maintainable at scale.",
  },
];
