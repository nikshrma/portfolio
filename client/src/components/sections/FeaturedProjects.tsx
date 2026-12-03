import { lazy, Suspense, useState } from "react";
import { featuredProjects, type FeaturedProject } from "@/data/projects";
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const ArchitectureDiagram = lazy(
  () => import("@/components/diagrams/ArchitectureDiagram"),
);

function Project({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  const [pinned, setPinned] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [diagramOpen, setDiagramOpen] = useState(false);
  const decision = project.architecturalDecisions[0];
  return (
    <article
      id={project.id}
      className={`work-poster work-poster-${index}`}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="poster-meta">
        <span>{project.subtitle}</span>
        <div>
          <span className="project-status">{project.status}</span>
          <a
            className="ink-link"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          {project.isLive && project.liveUrl && (
            <a
              className="ink-link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live
            </a>
          )}
        </div>
      </div>
      <div className="poster-composition">
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <div className="poster-art" data-pinned={pinned}>
          <div className="poster-decision" id={`${project.id}-decision`}>
            <span className="poster-label">Key Decision</span>
            <h4>{decision.decision}</h4>
            <p>{decision.rationale}</p>
          </div>
          <div className="poster-color-layer" aria-hidden="true">
            {project.id === "heimdall" ? (
              <svg className="poster-gateway" viewBox="0 0 240 160" fill="none">
                <path d="M16 80H80M160 80H190M190 80V32H218M190 80H218M190 80V128H218" />
                <path d="M80 128V62a40 40 0 0 1 80 0v66M100 128V64a20 20 0 0 1 40 0v64" />
                <path d="m54 70 10 10-10 10M120 48v64" />
                <circle cx="222" cy="32" r="7" />
                <circle cx="222" cy="80" r="7" />
                <circle cx="222" cy="128" r="7" />
              </svg>
            ) : (
              <span className="poster-glyph">
                {index === 0 ? "≋" : index === 1 ? "{ }" : "↔"}
              </span>
            )}
            <span>{project.technologies.slice(0, 2).join(" / ")}</span>
          </div>
          <button
            className="poster-touch-toggle"
            aria-expanded={pinned}
            aria-controls={`${project.id}-decision`}
            onClick={() => setPinned((value) => !value)}
          >
            <span>{pinned ? "Back to artwork" : "Reveal key decision"}</span>
            <span aria-hidden="true">{pinned ? "−" : "+"}</span>
          </button>
        </div>
      </div>
      <div className="poster-description">
        <p>{project.longDescription}</p>
        <button
          className="poster-pin"
          aria-pressed={pinned}
          aria-controls={`${project.id}-decision`}
          onClick={() => setPinned((value) => !value)}
        >
          {pinned ? "Unpin decision" : "Pin decision"}
          <span aria-hidden="true">{pinned ? "−" : "+"}</span>
        </button>
      </div>
      <div className="poster-tech">
        {project.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <div className="poster-actions">
        <button
          className="poster-detail-toggle"
          aria-expanded={detailsOpen}
          aria-controls={`${project.id}-details`}
          onClick={() => setDetailsOpen((value) => !value)}
        >
          Engineering details{" "}
          <span aria-hidden="true">{detailsOpen ? "−" : "+"}</span>
        </button>
        <Dialog open={diagramOpen} onOpenChange={setDiagramOpen}>
          <DialogTrigger asChild>
            <button className="poster-diagram-button">
              System Architecture <span aria-hidden="true">⊞</span>
            </button>
          </DialogTrigger>
          <DialogContent className="architecture-modal" showCloseButton={false}>
            <header className="architecture-header">
              <div>
                <span className="architecture-eyebrow">
                  Engineering / System architecture
                </span>
                <DialogTitle>
                  {project.title}
                  <em> architecture</em>
                </DialogTitle>
              </div>
              <DialogClose
                className="architecture-close"
                aria-label="Close architecture diagram"
              >
                Close <span aria-hidden="true">×</span>
              </DialogClose>
            </header>
            <DialogDescription className="architecture-description">
              {project.diagram.description}
            </DialogDescription>
            <Suspense fallback={<p>Loading architecture diagram…</p>}>
              <ArchitectureDiagram diagram={project.diagram} fitViewport />
            </Suspense>
          </DialogContent>
        </Dialog>
      </div>
      <div
        id={`${project.id}-details`}
        className="poster-detail-drawer"
        hidden={!detailsOpen}
      >
        <div className="poster-engineering">
          <div>
            <h4>Engineering Challenges</h4>
            <ul>
              {project.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Key Decisions</h4>
            {project.architecturalDecisions.map((item) => (
              <div key={item.decision}>
                <h5>{item.decision}</h5>
                <p>{item.rationale}</p>
              </div>
            ))}
          </div>
          <div>
            <h4>Tradeoffs</h4>
            {project.tradeoffs.map((item) => (
              <div key={item.choice}>
                <h5>{item.choice}</h5>
                <p>{item.tradeoff}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
export default function FeaturedProjects() {
  return (
    <section id="projects" className="featured-work">
      <div className="container">
        <div className="work-heading">
          <div>
            <span className="gutter-label">Featured Work</span>
            <h2>
              Projects<span aria-hidden="true">✳</span>
            </h2>
          </div>
          <p>
            Engineering decisions, architectural tradeoffs, and the problems
            that made each system interesting.
          </p>
        </div>
        {featuredProjects.map((project, index) => (
          <Project key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
