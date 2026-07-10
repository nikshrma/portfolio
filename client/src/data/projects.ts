import type { DiagramData as ArchitectureDiagram } from "@/components/diagrams/architecture/types";

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  challenges: string[];
  architecturalDecisions: { decision: string; rationale: string }[];
  tradeoffs: { choice: string; tradeoff: string }[];
  technologies: string[];
  githubUrl: string;
  isLive: boolean;
  liveUrl?: string;
  status: "production" | "active" | "archived";
  diagram: ArchitectureDiagram;
}

export interface SmallProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  isLive: boolean;
  liveUrl?: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: "relay",
    title: "Relay",
    subtitle: "Real-time messaging infrastructure",
    description:
      "A real-time chat platform built from scratch using native WebSockets, PostgreSQL, and Express. Built to understand how modern messaging systems work under the hood without relying on Socket.IO or managed real-time services.",
    longDescription:
      "A real-time chat platform built from scratch using native WebSockets, PostgreSQL, and Express. Built to understand how modern messaging systems work under the hood without relying on Socket.IO or managed real-time services.",
    challenges: [
      "Authenticating WebSocket connections without middleware by verifying JWTs during the HTTP upgrade handshake.",
      "Keeping REST and WebSocket communication synchronized while maintaining a single source of truth for application state.",
      "Supporting horizontal scaling by routing messages between users connected to different backend instances.",
      "Validating untrusted payloads across both HTTP requests and raw WebSocket frames before reaching business logic.",
    ],
    architecturalDecisions: [
      {
        decision: "Raw WebSockets instead of Socket.IO",
        rationale:
          "Implemented the protocol directly using the ws library to understand connection lifecycle, message framing, authentication, and event handling without framework abstractions.",
      },
      {
        decision: "Redis Pub/Sub as the messaging backbone",
        rationale:
          "Introduced Redis Pub/Sub to decouple message delivery from individual server instances, enabling horizontal scaling while keeping latency low.",
      },
      {
        decision: "Hybrid REST + WebSocket architecture",
        rationale:
          "Used REST for authentication, history retrieval, and CRUD operations, while reserving WebSockets exclusively for real-time communication.",
      },
    ],
    tradeoffs: [
      {
        choice: "Redis Pub/Sub over Kafka",
        tradeoff:
          "Redis provides lightweight, low-latency message fan-out without the operational complexity of a distributed log. Kafka would improve durability and replayability but is unnecessary at this scale.",
      },
      {
        choice: "Native WebSockets over Socket.IO",
        tradeoff:
          "Using raw WebSockets required implementing reconnection, authentication, and protocol handling manually, but provided a much deeper understanding of the underlying technology.",
      },
      {
        choice: "REST + WebSockets instead of GraphQL subscriptions",
        tradeoff:
          "Separating request/response operations from real-time events keeps responsibilities clear and avoids introducing unnecessary infrastructure.",
      },
    ],
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "WebSockets",
      "JWT",
      "Docker",
    ],
    githubUrl: "https://github.com/nikshrma/relay",
    isLive: true,
    liveUrl: "https://relay.nikshrma.dev",
    status: "active",
    diagram: {
      description: "Frontend hooks and clients connect to REST and WebSocket backends, with Redis Pub/Sub for cross-instance delivery and Prisma/PostgreSQL for persistence.",
      nodes: [
        { id: "auth", label: "AuthContext", type: "client" },
        { id: "history", label: "useMessages", type: "client" },
        { id: "live", label: "useWebSocket", type: "client" },
        { id: "axios", label: "API Client\n(axios)", type: "service" },
        { id: "ws-api", label: "WebSocket API", type: "service" },
        { id: "rest", label: "REST Routes", type: "server" },
        { id: "ws-server", label: "WebSocket Server", type: "server" },
        { id: "redis", label: "Redis Pub/Sub", type: "queue" },
        { id: "prisma", label: "Prisma ORM", type: "service" },
        { id: "pg", label: "PostgreSQL", type: "database" },
      ],
      edges: [
        { from: "auth", to: "axios" },
        { from: "history", to: "axios" },
        { from: "live", to: "ws-api" },
        { from: "axios", to: "rest" },
        { from: "ws-api", to: "ws-server" },
        { from: "rest", to: "prisma" },
        { from: "ws-server", to: "redis", bidirectional: true },
        { from: "ws-server", to: "prisma" },
        { from: "prisma", to: "pg" },
      ],
    },
  },
  {
    id: "ariadne",
    title: "Ariadne",
    subtitle: "HTTP framework in Modern C++",
    description:
      "An Express-inspired HTTP framework built from scratch in Modern C++ — raw POSIX sockets, manual HTTP/1.1 parsing, and a hand-rolled thread pool, with no external networking libraries.",
    longDescription:
      "An Express-inspired HTTP framework built from scratch in Modern C++ — raw POSIX sockets, manual HTTP/1.1 parsing, and a hand-rolled thread pool, with no external networking libraries.",
    challenges: [
      "Implementing a complete HTTP/1.1 request lifecycle directly on top of POSIX sockets without relying on existing networking libraries.",
      "Correctly supporting persistent HTTP/1.1 connections while handling connection reuse, timeouts, and graceful shutdown.",
      "Designing an Express-inspired middleware pipeline that supports request interception, early termination, and sequential execution.",
      "Building a concurrent request processing model using a custom thread pool without introducing race conditions or resource leaks.",
    ],
    architecturalDecisions: [
      {
        decision: "Express-inspired middleware pipeline",
        rationale:
          "Built request processing around composable middleware, allowing authentication, logging, validation, and other cross-cutting concerns to execute before route handlers.",
      },
      {
        decision: "Dynamic routing with parameter extraction",
        rationale:
          "Implemented support for parameterized routes (/users/:id) and automatic extraction of route parameters instead of limiting the framework to exact path matching.",
      },
      {
        decision: "Persistent HTTP/1.1 connections",
        rationale:
          "Designed the server around Keep-Alive semantics instead of closing the socket after every request, aligning the framework with modern HTTP behavior.",
      },
      {
        decision: "Fixed-size thread pool",
        rationale:
          "Used a reusable worker pool to process concurrent client connections while avoiding the overhead of creating a new thread per request.",
      },
    ],
    tradeoffs: [
      {
        choice: "Thread pool over event-driven architecture",
        tradeoff:
          "A thread pool keeps the implementation straightforward and leverages true parallelism on multicore CPUs, though it consumes more resources than an epoll-based event loop at very high connection counts.",
      },
      {
        choice: "Linear route matching over routing tries",
        tradeoff:
          "Sequential route lookup keeps the implementation simple and readable. A trie or radix tree would improve scalability for applications with thousands of registered routes.",
      },
      {
        choice: "Manual HTTP parsing over parser libraries",
        tradeoff:
          "Parsing HTTP requests internally provided a much deeper understanding of the protocol at the cost of significantly more implementation complexity.",
      },
    ],
    technologies: ["C++", "POSIX Sockets", "Multithreading"],
    githubUrl: "https://github.com/nikshrma/ariadne",
    isLive: false,
    status: "active",
    diagram: {
      description: "Connection flow from TCP acceptor through thread-pool dispatch into a worker thread that owns the request lifecycle, including parsing, middleware, routing, handling, and keep-alive response flow.",
      nodes: [
        { id: "tcp", label: "TCP Socket", type: "external" },
        { id: "accept", label: "Server Socket\nAcceptor", type: "server" },
        { id: "pool", label: "Thread Pool", type: "service" },
        { id: "worker", label: "Worker Thread", type: "server" },
        { id: "parser", label: "HTTP Request\nParsing", type: "service" },
        { id: "mw", label: "Middleware\nPipeline", type: "service" },
        { id: "router", label: "Route Matching", type: "service" },
        { id: "handler", label: "Route Handler", type: "server" },
        { id: "response", label: "Send HTTP\nResponse", type: "service" },
        { id: "close", label: "Close\nConnection", type: "external" },
      ],
      edges: [
        { from: "tcp", to: "accept" },
        { from: "accept", to: "pool" },
        { from: "pool", to: "worker" },
        { from: "worker", to: "parser" },
        { from: "parser", to: "mw" },
        { from: "mw", to: "router" },
        { from: "router", to: "handler" },
        { from: "handler", to: "response" },
        { from: "response", to: "worker", label: "keep-alive" },
        { from: "response", to: "close" },
      ],
    },
  },
  {
    id: "wallet-system",
    title: "Wallet System",
    subtitle: "Transactional financial ledger",
    description:
      "A full-stack digital wallet platform built as a TurboRepo monorepo. Designed to explore transaction safety, authentication, CI/CD pipelines, Docker-based deployments, webhook processing, and scalable application architecture.",
    longDescription:
      "A full-stack digital wallet platform built as a TurboRepo monorepo. Designed to explore transaction safety, authentication, CI/CD pipelines, Docker-based deployments, webhook processing, and scalable application architecture.",
    challenges: [
      "Maintaining transactional consistency during concurrent peer-to-peer transfers while preventing double-spending and race conditions.",
      "Processing asynchronous bank webhook events securely without trusting external payloads by default.",
      "Sharing database models, UI components, and TypeScript types across multiple applications within a single monorepo.",
      "Coordinating authentication, wallet operations, and payment workflows while preserving clear separation of concerns.",
    ],
    architecturalDecisions: [
      {
        decision: "TurboRepo monorepo architecture",
        rationale:
          "Structured the system as separate applications with shared packages for database access, UI components, and TypeScript configuration to keep cross-application changes consistent.",
      },
      {
        decision: "Row-level database locking for transfers",
        rationale:
          "Protected balance updates using database transactions and row-level locking to ensure concurrent transfers cannot produce inconsistent account balances.",
      },
      {
        decision: "Dedicated webhook service",
        rationale:
          "Isolated bank webhook processing into a separate Express application, keeping external payment events independent from user-facing request handling.",
      },
      {
        decision: "Shared Prisma package",
        rationale:
          "Centralized the Prisma schema and generated client so every application interacts with the database through a single source of truth.",
      },
    ],
    tradeoffs: [
      {
        choice: "Database locking over optimistic concurrency",
        tradeoff:
          "Row-level locking guarantees correctness for financial transfers but introduces additional database contention under heavy concurrent workloads.",
      },
      {
        choice: "Separate webhook service over integrating into the main application",
        tradeoff:
          "Isolating webhook processing improves separation of concerns and fault isolation, at the cost of deploying and maintaining another service.",
      },
      {
        choice: "Monorepo over multiple repositories",
        tradeoff:
          "A single workspace simplifies code sharing and coordinated changes across applications, though it requires additional build orchestration and tighter package coupling.",
      },
    ],
    technologies: [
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
    githubUrl: "https://github.com/nikshrma/wallet-system",
    isLive: false,
    status: "active",
    diagram: {
      description: "TurboRepo workspace flow connecting user-facing and webhook applications to shared packages and a central Prisma-backed PostgreSQL database.",
      nodes: [
        { id: "client", label: "User Client", type: "external" },
        { id: "bank", label: "Banking\nProvider", type: "external" },
        { id: "user-app", label: "User Application\n(Next.js)", type: "server" },
        { id: "webhook", label: "Webhook Handler\n(Express.js)", type: "server" },
        { id: "ui", label: "UI Components", type: "service" },
        { id: "store", label: "State Management", type: "service" },
        { id: "db-package", label: "Database Client\n(Prisma)", type: "service" },
        { id: "pg", label: "PostgreSQL", type: "database" },
      ],
      edges: [
        { from: "client", to: "user-app" },
        { from: "bank", to: "webhook" },
        { from: "user-app", to: "ui" },
        { from: "user-app", to: "store" },
        { from: "user-app", to: "db-package" },
        { from: "webhook", to: "db-package" },
        { from: "db-package", to: "pg" },
      ],
    },
  },
];

export const currentlyBuilding: FeaturedProject[] = [
  {
    id: "ariadne-current",
    title: "Ariadne",
    subtitle: "HTTP framework in Modern C++",
    description:
      "An Express-inspired HTTP framework built from scratch in Modern C++ — raw POSIX sockets, manual HTTP/1.1 parsing, and a hand-rolled thread pool, with no external networking libraries.",
    longDescription:
      "An Express-inspired HTTP framework built from scratch in Modern C++ — raw POSIX sockets, manual HTTP/1.1 parsing, and a hand-rolled thread pool, with no external networking libraries.",
    challenges: [
      "Replace linear route matching with a radix tree for faster routing.",
      "Replace thread-per-connection with an event-driven epoll architecture.",
      "Introduce zero-copy file serving using sendfile() for static assets.",
      "Explore adaptive thread pool sizing instead of a fixed worker count.",
    ],
    architecturalDecisions: [],
    tradeoffs: [],
    technologies: ["C++", "POSIX Sockets", "Multithreading"],
    githubUrl: "https://github.com/nikshrma/ariadne",
    isLive: false,
    status: "active",
    diagram: {
      description: "",
      nodes: [],
      edges: [],
    },
  },
];

export const smallProjects: SmallProject[] = [
  {
    id: "medium-clone",
    title: "Medium Clone",
    description:
      "A full-stack publishing platform inspired by Medium, featuring a TypeScript backend, PostgreSQL persistence, JWT authentication, and a shared validation package published to npm.",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Docker",
      "Zod",
    ],
    githubUrl: "https://github.com/nikshrma/medium",
    isLive: false,
  },
];
