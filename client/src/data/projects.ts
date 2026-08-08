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
    id: "proteus",
    title: "Proteus",
    subtitle: "Systems benchmarking across storage architectures",
    description:
      "A systems benchmark comparing equivalent Go and Node.js backends across five progressively realistic storage architectures, using k6, Prometheus, Grafana, pprof, and Clinic.js to measure not just performance, but why it changes.",
    longDescription:
      "A systems benchmark comparing equivalent Go and Node.js backends across five progressively realistic storage architectures, using k6, Prometheus, Grafana, pprof, and Clinic.js to measure not just performance, but why it changes.",
    challenges: [
      "Designing identical HTTP services in Go and Node.js while ensuring the runtime remained the only meaningful variable between implementations.",
      "Isolating storage architecture as the independent variable by evolving one backend component at a time without changing the public API or workload.",
      "Building a reproducible benchmarking pipeline with dedicated load generation, observability, and profiling infrastructure across multiple machines.",
      "Interpreting performance beyond requests per second by correlating throughput, latency, runtime profiles, and infrastructure metrics.",
    ],
    architecturalDecisions: [
      {
        decision: "Stable storage interface across all benchmark versions",
        rationale:
          "Every storage backend implements the same interface, allowing memory, PostgreSQL, Redis, and cached architectures to be swapped without changing request handling or benchmark methodology.",
      },
      {
        decision: "Identical APIs across Go and Node.js",
        rationale:
          "Both implementations expose the same routes, request flow, and storage abstraction so performance differences primarily reflect runtime and ecosystem behavior rather than application design.",
      },
      {
        decision: "Integrated observability and profiling",
        rationale:
          "Combined Prometheus metrics, Grafana dashboards, Go pprof, and Clinic.js flame graphs to understand the causes of performance differences instead of relying solely on benchmark numbers.",
      },
    ],
    tradeoffs: [
      {
        choice: "End-to-end service benchmarks over microbenchmarks",
        tradeoff:
          "Provides insights closer to production systems, but makes it harder to attribute every performance difference to a single language feature.",
      },
      {
        choice: "Warm-run methodology instead of statistical averaging",
        tradeoff:
          "Reflects steady-state application performance after runtime warmup while avoiding noisy cold-start measurements, though it does not report variance across runs.",
      },
      {
        choice: "Raw SQL over ORMs",
        tradeoff:
          "Removes ORM overhead as a benchmark variable and keeps comparisons focused on runtime, networking, and storage behavior, at the cost of additional implementation effort.",
      },
    ],
    technologies: [
      "Go",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Prometheus",
      "Grafana",
      "k6",
      "pprof",
      "Clinic.js",
    ],
    githubUrl: "https://github.com/nikshrma/proteus",
    isLive: false,
    status: "active",
    diagram: {
      description:
        "One k6 workload targets equivalent Go and Node.js services that share the same HTTP behavior and storage contract. Each benchmark run swaps a single persistence design beneath that contract while Prometheus, Grafana, pprof, and Clinic.js capture the resulting runtime behavior.",
      nodes: [
        { id: "load", label: "k6 Workload\n70/30 Mix", type: "external" },
        { id: "go", label: "Go Service\nnet/http", type: "server" },
        { id: "node", label: "Node Service\nExpress", type: "server" },
        { id: "api", label: "Stable API\n/shorten + /:code", type: "service" },
        { id: "store", label: "Store\nContract", type: "proxy" },
        { id: "memory", label: "v1 Memory\nMap", type: "database" },
        { id: "sharded", label: "v2 32-Shard\nMemory", type: "database" },
        { id: "postgres", label: "v3\nPostgreSQL", type: "database" },
        { id: "redis", label: "v4\nRedis", type: "database" },
        { id: "cached", label: "v5 Redis\n+ PostgreSQL", type: "database" },
        { id: "metrics", label: "Prometheus\n/metrics", type: "service" },
        { id: "grafana", label: "Grafana\nDashboards", type: "service" },
        { id: "profiles", label: "pprof /\nClinic.js", type: "service" },
      ],
      edges: [
        { from: "load", to: "go", label: "same script" },
        { from: "load", to: "node", label: "same script" },
        { from: "go", to: "api" },
        { from: "node", to: "api" },
        { from: "api", to: "store", label: "read/write" },
        { from: "store", to: "memory" },
        { from: "store", to: "sharded" },
        { from: "store", to: "postgres" },
        { from: "store", to: "redis" },
        { from: "store", to: "cached" },
        { from: "api", to: "metrics" },
        { from: "metrics", to: "grafana" },
        { from: "api", to: "profiles" },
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
      description:
        "Connection flow from TCP acceptor through thread-pool dispatch into a worker thread that owns the request lifecycle, including parsing, middleware, routing, handling, and keep-alive response flow.",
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
    isLive: false,
    liveUrl: "https://relay.nikshrma.dev",
    status: "active",
    diagram: {
      description:
        "Frontend hooks and clients connect to REST and WebSocket backends, with Redis Pub/Sub for cross-instance delivery and Prisma/PostgreSQL for persistence.",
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
];

export const currentlyBuilding: FeaturedProject[] = [
  {
    id: "heimdall-current",
    title: "Heimdall",
    subtitle: "Production oriented HTTP gateway in Go",
    description:
      "A production-oriented HTTP gateway built from scratch in Go, featuring reverse proxying, configurable routing, load balancing, and active backend health checks.",
    longDescription:
      "A production-oriented HTTP gateway built from scratch in Go — reverse proxying, configurable routing, load balancing, and active backend health checks, with resilience, rate limiting, and observability planned.",
    challenges: [
      "Design a circuit breaker that prevents cascading failures without masking temporary backend recovery.",
      "Determine when retries help availability — and when they create a retry storm that makes an unhealthy backend worse.",
      "Implement a concurrent token-bucket rate limiter and reason about burst capacity, refill rates, and per-client fairness.",
      "Design observability that makes failures diagnosable under load — structured logs, metrics, latency distributions, and backend-level visibility.",
    ],
    architecturalDecisions: [],
    tradeoffs: [],
    technologies: ["Go", "zerlog", "net/http"],
    githubUrl: "https://github.com/nikshrma/heimdall",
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
    id: "wallet-system",
    title: "Wallet System",
    description:
      "A full-stack digital wallet built as a TurboRepo monorepo, featuring transactional transfers, row-level database locking, shared packages, and webhook-based payment processing.",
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
  },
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
