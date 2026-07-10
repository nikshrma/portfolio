export interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Why I Ditched Socket.IO for Raw WebSockets (And What I Learned)",
    description:
      "Replacing Socket.IO with native WebSockets meant rebuilding reconnection logic, routing, and connection management-but it also revealed exactly what real-time abstractions hide.",
    url: "https://dev.to/nikhilsharma6/why-i-ditched-socketio-for-raw-websockets-and-what-i-learned-55i6",
    publishedAt: "Jul 4, 2026",
    readingTime: "4 min",
    tags: ["WebSockets", "Systems", "Architecture"],
  },
  {
    id: "2",
    title: "Designing a REST + WebSocket Architecture",
    description:
      "Why my chat application uses REST for state synchronization and WebSockets exclusively for live events, and how that simplified scaling and backend design.",
    url: "https://dev.to/nikhilsharma6/why-i-chose-a-dual-protocol-architecture-rest-websockets-4co0",
    publishedAt: "Jun 25, 2026",
    readingTime: "4 min",
    tags: ["Architecture", "REST", "WebSockets"],
  },
  {
    id: "3",
    title: "The WebSocket Auth Problem: Cookies vs. Bearer Tokens",
    description:
      "Exploring cookie-based and bearer-token authentication during the WebSocket handshake, along with the trade-offs each approach introduces.",
    url: "https://dev.to/nikhilsharma6/the-websocket-auth-problem-cookies-vs-bearer-tokens-4eel",
    publishedAt: "Jun 3, 2026",
    readingTime: "4 min",
    tags: ["Security", "Authentication", "WebSockets"],
  },
  {
    id: "4",
    title: "The Stale Closure Bug That Haunted My Chat App",
    description:
      "A deep dive into one of React's most subtle bugs, how it affected real-time messaging, and the patterns I now use to avoid it.",
    url: "https://dev.to/nikhilsharma6/the-stale-closure-bug-that-haunted-my-chat-app-khp",
    publishedAt: "Jun 14, 2026",
    readingTime: "3 min",
    tags: ["React", "Debugging", "JavaScript"],
  },
  {
    id: "5",
    title: "I Built a Real-Time Chat App from Scratch — Here's What I Learned",
    description:
      "A reflection on building a real-time chat application end to end, including the protocol decisions, state management trade-offs, and architectural lessons that emerged along the way.",
    url: "https://dev.to/nikhilsharma6/i-built-a-real-time-chat-app-from-scratch-heres-what-i-learned",
    publishedAt: "May 26, 2026",
    readingTime: "4 min",
    tags: ["Architecture", "WebSockets", "Systems"],
  },
];

export const writingIntro = {
  platform: "Dev.to",
  platformUrl: "https://dev.to/nikhilsharma6",
  description:
    "I write about backend engineering, distributed systems, networking, and the things I learn while building. Writing is how I verify understanding — if I cannot explain it clearly, I do not understand it well enough.",
};
