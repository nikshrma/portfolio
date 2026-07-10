export interface PhilosophyPrinciple {
  statement: string;
  elaboration: string;
}

export const philosophyPrinciples: PhilosophyPrinciple[] = [
  {
    statement: "Learn by building from first principles.",
    elaboration:
      "Reading about TCP is not the same as implementing a socket server. The gap between understanding and knowing is always a project built to learn.",
  },
  {
    statement: "Abstracting code makes future development easier.",
    elaboration:
      "It is easy to write all the logic in one function and call it a day. Until you need to add a new service.",
  },
  {
    statement: "Simplicity scales.",
    elaboration:
      "Complex systems fail in complex ways. The most maintainable architecture is the one that solves exactly the problem at hand.",
  },
  {
    statement: "Performance follows understanding.",
    elaboration:
      "You cannot optimize what you do not understand. Profiling and Measurement go a long way.",
  },
  {
    statement: "Build software that remains maintainable.",
    elaboration:
      "Code is read far more often than it is written. Clarity is one of the most desirable features.",
  },
];

export const whoIAm = {
  paragraphs: [
    "I am a Computer Science student who enjoys taking software apart to understand how it really works. I care less about using frameworks and more about the ideas underneath them, and the tradeoffs behind every abstraction.",
    "Most of my time goes into backend engineering. I like building things from first principles, whether that means implementing an HTTP server in Modern C++, benchmarking different runtimes, or exploring distributed systems, networking, and infrastructure to understand why production systems are designed the way they are.",
    "I document what I learn as I go. Writing forces me to organize my thoughts, challenge my assumptions, and explain ideas clearly enough that someone else can learn from them too.",
  ],
  outsideTheCode: [
    "I've always enjoyed understanding things deeply rather than memorizing them. That approach has helped me maintain a 9.96 GPA, but more importantly, it has made learning something I genuinely look forward to rather than something I have to do.",
    "Outside of software, you'll usually find me reading, learning Japanese, watching films or anime, or simply exploring something new. Curiosity doesn't really stop when I close my editor, it instead just finds a different subject.",
  ],
};
