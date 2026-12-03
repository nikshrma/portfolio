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
    id: "heimdall",
    title: "Heimdall",
    subtitle: "Resilience-focused API gateway in Go",
    description:
      "A Go reverse proxy and API gateway built to study failure under load, combining circuit breaking, bounded retries, and rate limiting with reproducible chaos experiments and detailed recovery analysis.",
    longDescription:
      "A Go reverse proxy and API gateway built to study failure under load, combining circuit breaking, bounded retries, and rate limiting with reproducible chaos experiments and detailed recovery analysis.",
    challenges: [
      "Tracing cascading backend failures to transport connection churn and ephemeral port exhaustion during retry-heavy workloads, rather than faulty breaker logic.",
      "Coordinating atomic circuit breaker transitions and serialized recovery probes without allowing concurrent requests to overwhelm a recovering backend.",
      "Bounding retry latency with explicit transport timeouts while preventing duplicate side effects and premature response writes to clients.",
      "Correlating container failures, breaker state transitions, and route-level errors to distinguish backend availability from actual gateway routing eligibility.",
    ],
    architecturalDecisions: [
      {
        decision: "Fail fast when backends are ineligible",
        rationale:
          "Reject requests immediately when every backend is breaker-gated or excluded, bounding resource consumption instead of accumulating queued requests during outages.",
      },
      {
        decision: "Explicit transport pooling and timeouts",
        rationale:
          "Reuse warm connections and bound dial and response-header waits so retry-heavy traffic cannot compound connection churn with unbounded network stalls.",
      },
      {
        decision: "Serialized probes with configurable cooldown",
        rationale:
          "Use atomic gating to admit one recovery probe at a time, with configurable cooldowns that reflect workload timescales and backend recovery behavior.",
      },
    ],
    tradeoffs: [
      {
        choice: "Passive recovery over background probing",
        tradeoff:
          "Inline failure tracking avoids synthetic polling overhead, but recovered backends remain unavailable until cooldown expires and incoming requests complete the required serialized probes.",
      },
      {
        choice: "Local rate limiting over Redis",
        tradeoff:
          "Sharded in-memory token buckets avoid network hops and external dependencies, but limits remain local to each gateway instance rather than shared across replicas.",
      },
      {
        choice: "Response buffering over direct streaming",
        tradeoff:
          "Buffering prevents partial responses from reaching clients before retry decisions are final, at the cost of heap usage proportional to response body size.",
      },
    ],
    technologies: [
      "Go",
      "net/http",
      "Docker",
      "Prometheus",
      "Grafana",
      "k6",
      "zerolog",
    ],
    githubUrl: "https://github.com/nikshrma/heimdall",
    isLive: false,
    status: "active",
    diagram: {
      description:
        "Requests pass through route matching and rate limiting before retry policy selects an eligible backend through its circuit breaker. A pooled HTTP transport records outcomes, while Prometheus and Grafana expose behavior during Docker chaos experiments.",
      nodes: [
        { id: "client", label: "HTTP Client", type: "client" },
        { id: "router", label: "Radix-tree\nRouter", type: "service" },
        { id: "limiter", label: "Sharded\nToken Buckets", type: "service" },
        {
          id: "retry",
          label: "Retry Policy\nResponse Buffer",
          type: "service",
        },
        { id: "balancer", label: "Round-Robin\nBalancer", type: "service" },
        {
          id: "breaker",
          label: "Circuit Breaker\nPer Backend",
          type: "service",
        },
        { id: "proxy", label: "Reverse Proxy\nHTTP Transport", type: "proxy" },
        { id: "backends", label: "Backend\nContainers", type: "server" },
        { id: "chaos", label: "Chaos Runner\nDocker API", type: "external" },
        { id: "metrics", label: "Prometheus", type: "service" },
        { id: "grafana", label: "Grafana", type: "service" },
      ],
      edges: [
        { from: "client", to: "router" },
        { from: "router", to: "limiter" },
        { from: "limiter", to: "retry", label: "allowed" },
        { from: "retry", to: "balancer", label: "select / reselect" },
        { from: "balancer", to: "breaker", label: "eligibility" },
        { from: "breaker", to: "proxy", label: "admitted" },
        { from: "proxy", to: "backends" },
        { from: "proxy", to: "breaker", label: "record outcome" },
        { from: "chaos", to: "backends", label: "stop / revive" },
        { from: "proxy", to: "metrics", label: "metrics" },
        { from: "metrics", to: "grafana" },
        { from: "chaos", to: "grafana", label: "annotations" },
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

export const currentlyBuilding: FeaturedProject[] = [];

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
  {
    id: "proteus",
    title: "Proteus",
    description:
      "A systems benchmark comparing Go and Node.js across five storage architectures, using reproducible workloads, runtime profiling, and observability to explain performance differences.",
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
  },
];
