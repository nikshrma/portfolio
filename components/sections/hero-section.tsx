import { Github, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/site";

export function HeroSection() {
  return (
    <section
      id="home"
      className="container grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-20"
    >
      <div className="animate-fade-up">
        <p className="section-kicker">{profile.tagline}</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-5 text-xl font-medium text-blue-200">{profile.role}</p>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          {profile.description}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href="#projects">View Projects</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} />
              GitHub
            </a>
          </Button>
        </div>
      </div>
      <div className="rounded-lg border border-blue-300/20 bg-[#081522] shadow-2xl shadow-blue-950/30">
        <div className="flex items-center gap-2 border-b border-blue-300/10 px-4 py-3 text-slate-400">
          <Terminal size={17} />
          <span className="font-mono text-xs">terminal</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 text-slate-200 sm:p-6">
          <code>{`$ whoami

Nikhil Sharma

Languages:
- TypeScript
- C++
- Go
- JavaScript
- SQL

Currently:
- Learning System Design
- Learning DevOps
- Preparing for GSoC`}</code>
        </pre>
      </div>
    </section>
  );
}
