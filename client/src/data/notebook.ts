export interface NotebookEntry {
  id: string;
  category: "benchmarking" | "observability" | "profiling" | "infrastructure" | "experiment";
  title: string;
  description: string;
  findings: string[];
  tools: string[];
  date: string;
}

export const notebookEntries: NotebookEntry[] = [
  {
    id: "nb-1",
    category: "benchmarking",
    title: "Benchmarking Ariadne vs Go net/http vs Express",
    description:
      "Compared throughput and latency across three HTTP servers under identical Docker resource limits using k6, isolating I/O-bound vs CPU-bound behavior.",
    findings: [
      "On a lightweight I/O-only workload, Express edged out Go net/http and Ariadne (751 vs 719 vs 707 req/s) by avoiding thread-handoff overhead entirely.",
      "Under mixed I/O + CPU load, Ariadne reached throughput parity with Go net/http at 756 req/s once its thread pool was correctly sized.",
      "Express's single-threaded event loop serialized fib(30) calls under the same load, pushing ramping p95 latency to 153ms - roughly 40x worse than Go or Ariadne.",
    ],
    tools: ["C++", "Go", "Node.js", "k6", "Docker"],
    date: "2026-07",
  },
  {
    id: "nb-2",
    category: "profiling",
    title: "Thread Pool Sizing vs Connection Concurrency",
    description:
      "A CPU-bound endpoint (fib(30)) collapsed throughput from hundreds of req/s to ~40 req/s, exposing a thread pool sized for parallelism instead of concurrency.",
    findings: [
      "The pool was sized via hardware_concurrency() (4 threads), but after the keep-alive fix, each worker now owned an entire persistent connection.",
      "With 200 concurrent k6 VUs and only 4 workers, 196 connections queued in the accept backlog regardless of individual request cost.",
      "Resizing to 250 threads fixed it - RAM usage stayed under 15MB since Linux reserves 8MB of virtual, not physical, stack per thread.",
    ],
    tools: ["C++", "Threading", "Docker"],
    date: "2026-07",
  },
  {
    id: "nb-3",
    category: "infrastructure",
    title: "Scaling WebSockets Across Instances with Redis Pub/Sub",
    description:
      "An in-memory Map<userId, WebSocket> worked for a single Node.js instance but broke the moment two users landed on different servers.",
    findings: [
      "Users on different server instances couldn't reach each other since connection state lived only in local process memory.",
      "Publishing messages and presence events to Redis channels let every instance subscribe and deliver only to locally-held sockets.",
      "The same pub/sub pattern extended cleanly to group-chat fan-out without changing the WebSocket event schema.",
    ],
    tools: ["Node.js", "Redis", "WebSockets"],
    date: "2026-05",
  },
];
