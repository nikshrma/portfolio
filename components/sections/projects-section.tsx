import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projects } from "@/data/site";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell">
      <p className="section-kicker">Projects</p>
      <h2 className="section-title">Backend-heavy projects built to understand real architecture tradeoffs.</h2>
      <p className="section-copy">
        These projects focus on authentication, persistence, transactions,
        WebSockets, deployment workflows, and full-stack structure.
      </p>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.slug}
            className="bg-card/85 transition-colors hover:border-blue-300/35"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <CardTitle>{project.title}</CardTitle>
                {project.featured ? <Badge>Featured</Badge> : null}
              </div>
              <p className="text-sm leading-6 text-slate-300">{project.description}</p>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2 text-sm text-slate-400">
                {project.highlights.slice(0, 4).map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} className="border-slate-600/60 bg-slate-900 text-slate-200">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="outline" size="sm">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github size={16} />
                    GitHub
                  </a>
                </Button>
                <Button asChild variant="secondary" size="sm">
                  <a href={project.liveUrl}>
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
