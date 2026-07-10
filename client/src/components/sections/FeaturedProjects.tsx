// FeaturedProjects — Quiet Modernism
// Each project is a miniature engineering article, not a card.
// Layout: full-width, alternating composition per project.
// Architecture diagrams inline with the narrative.
// Ghost numeral "03" anchors.

import { featuredProjects } from "@/data/projects";
import ArchitectureDiagram from "@/components/diagrams/ArchitectureDiagram";
import EditorialHeading from "@/components/EditorialHeading";
import { useTheme } from "@/contexts/ThemeContext";
import { useIsMobile } from "@/hooks/useMobile";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOptions,
} from "@/hooks/useScrollReveal";

function ExternalLinkIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M2 10L10 2M10 2H5M10 2V7" />
    </svg>
  );
}

const PROJECT_COLORS = [
  "text-foreground/25",
  "text-foreground/20",
  "text-foreground/15",
];

function TechnologyStack({ technologies }: { technologies: string[] }) {
  const [hovered, setHovered] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const restingText = isDark
    ? "rgba(255, 255, 255, 0.68)"
    : "rgba(38, 38, 38, 0.65)";
  const restingBorder = isDark
    ? "rgba(255, 255, 255, 0.18)"
    : "rgba(0, 0, 0, 0.16)";
  const accentText = isDark
    ? "rgba(99, 140, 255, 0.9)"
    : "rgba(29, 78, 216, 0.78)";
  const accentBorder = isDark
    ? "rgba(99, 140, 255, 0.46)"
    : "rgba(29, 78, 216, 0.38)";
  const accentBorderStrong = isDark
    ? "rgba(99, 140, 255, 0.58)"
    : "rgba(29, 78, 216, 0.5)";
  const accentWash = isDark
    ? "rgba(99, 140, 255, 0.08)"
    : "rgba(29, 78, 216, 0.045)";
  const accentWashStrong = isDark
    ? "rgba(99, 140, 255, 0.12)"
    : "rgba(29, 78, 216, 0.07)";

  return (
    <div
      className="flex flex-wrap gap-x-3 gap-y-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {technologies.map((tech, index) => {
        const delay = hovered
          ? index * 0.045
          : (technologies.length - 1 - index) * 0.045;

        return (
          <motion.span
            key={tech}
            animate={{
              y: hovered ? -2.5 : 0,
              color: hovered ? accentText : restingText,
              borderColor: hovered ? accentBorder : restingBorder,
              backgroundColor: hovered ? accentWash : "rgba(29, 78, 216, 0)",
            }}
            whileHover={{
              y: hovered ? -4 : -1.5,
              color: accentText,
              borderColor: accentBorderStrong,
              backgroundColor: accentWashStrong,
            }}
            transition={{
              duration: 0.28,
              delay,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-mono-code text-xs border px-2.5 py-1 rounded-sm max-md:max-w-full max-md:min-w-0 max-md:whitespace-normal max-md:break-words"
          >
            {tech}
          </motion.span>
        );
      })}
    </div>
  );
}

export default function FeaturedProjects() {
  const isMobile = useIsMobile();
  const [openDiagramId, setOpenDiagramId] = useState<string | null>(null);

  return (
    <section id="projects" className="section-gap relative overflow-hidden">
      {/* Ghost numeral */}
      <div
        className="absolute left-0 top-0 ghost-numeral pointer-events-none select-none"
        aria-hidden="true"
      >
        03
      </div>

      <div className="container relative z-10">
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-14 md:mb-16"
        >
          <span className="gutter-label">Featured Work</span>
          <hr className="rule mt-4" />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-20"
        >
          <EditorialHeading
            className="font-display text-foreground"
            style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
          >
            Projects
          </EditorialHeading>
          <p className="text-foreground/62 mt-3 max-w-xl text-[15px] leading-relaxed">
            Engineering decisions, architectural tradeoffs, and the problems
            that made each system interesting.
          </p>
        </motion.div>

        {/* Project articles */}
        <div className="space-y-0">
          {featuredProjects.map((project, index) => {
            const isDiagramOpen = openDiagramId === project.id;

            return (
              <motion.article
                key={project.id}
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
                className="border-t border-border/35 py-16 md:py-20"
              >
                {/* Project header */}
                <motion.div variants={staggerItem} className="mb-12">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex items-center gap-5">
                      <span
                        className={`font-display leading-none ${PROJECT_COLORS[index]}`}
                        style={{ fontSize: "clamp(48px, 7vw, 80px)" }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-mono-code text-xs text-foreground/35">
                            {project.subtitle}
                          </span>
                          <span
                            className={`font-mono-code text-xs px-2 py-0.5 rounded-sm ${
                              project.status === "active"
                                ? "text-primary/65 bg-primary/8"
                                : "text-foreground/30 bg-foreground/5"
                            }`}
                          >
                            {project.status}
                          </span>
                        </div>
                        <EditorialHeading
                          as="h3"
                          className="font-display text-foreground"
                          style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
                        >
                          {project.title}
                        </EditorialHeading>
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono-code text-[11px] tracking-wide text-foreground/42 hover:text-foreground focus-visible:text-foreground transition-colors duration-200"
                      >
                        GitHub <ExternalLinkIcon />
                      </a>
                      {project.isLive && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono-code text-[11px] tracking-wide text-foreground/42 hover:text-foreground focus-visible:text-foreground transition-colors duration-200"
                        >
                          Live <ExternalLinkIcon />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Description + Diagram — side by side */}
                <motion.div
                  variants={staggerItem}
                  className="grid md:grid-cols-[1fr_1.1fr] gap-10 mb-14 overflow-visible"
                >
                  <div>
                    <p
                      className="text-foreground/75 leading-relaxed mb-8"
                      style={{ fontSize: "16px" }}
                    >
                      {project.longDescription}
                    </p>
                    {/* Technologies */}
                    <TechnologyStack technologies={project.technologies} />
                  </div>

                  {/* Architecture Diagram */}
                  <Dialog
                    open={isMobile && isDiagramOpen}
                    onOpenChange={(open) =>
                      setOpenDiagramId(open ? project.id : null)
                    }
                  >
                    <motion.div
                      whileHover={
                        isMobile
                          ? undefined
                          : {
                              y: -20,
                              scale: 1.4,
                              boxShadow: "0 26px 56px rgba(0, 0, 0, 0.14)",
                            }
                      }
                      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      onClick={
                        isMobile
                          ? () => setOpenDiagramId(project.id)
                          : undefined
                      }
                      className={`relative z-0 origin-center bg-secondary/50 rounded-sm p-5 border border-border/25 overflow-visible will-change-transform hover:z-20 ${isMobile ? "cursor-pointer" : ""}`}
                    >
                      <p className="gutter-label mb-4">System Architecture</p>
                      <ArchitectureDiagram diagram={project.diagram} />
                      {project.diagram.description && (
                        <p className="text-foreground/54 text-[13px] mt-4 leading-relaxed">
                          {project.diagram.description}
                        </p>
                      )}
                    </motion.div>
                    <DialogContent
                      className="max-md:max-w-[90vw] max-md:max-h-[85vh] max-md:overflow-auto max-md:p-5 max-md:duration-200 max-md:rounded-sm max-md:border-border/35 max-md:bg-background/98 max-md:shadow-[0_26px_56px_rgba(0,0,0,0.14)] md:hidden"
                      overlayClassName="max-md:bg-background/70 max-md:backdrop-blur-[2px] max-md:duration-200"
                      showCloseButton
                    >
                      <DialogTitle className="sr-only">
                        {project.title} architecture diagram
                      </DialogTitle>
                      <DialogDescription className="sr-only">
                        Inspect the system architecture diagram.
                      </DialogDescription>
                      <div className="w-full min-w-[min(720px,calc(90vw-2.5rem))]">
                        <p className="gutter-label mb-4">System Architecture</p>
                        <ArchitectureDiagram
                          diagram={project.diagram}
                          fitViewport
                        />
                        {project.diagram.description && (
                          <p className="text-foreground/54 text-[13px] mt-4 leading-relaxed">
                            {project.diagram.description}
                          </p>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                </motion.div>

                {/* Engineering details — 3 columns */}
                <motion.div
                  variants={staggerItem}
                  className="grid md:grid-cols-3 gap-8 pt-8 border-t border-border/20"
                >
                  {/* Challenges */}
                  <div>
                    <p className="gutter-label mb-5">Engineering Challenges</p>
                    <ul className="space-y-4">
                      {project.challenges.map((c, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-foreground/35 font-mono-code text-xs mt-0.5 shrink-0">
                            —
                          </span>
                          <span className="text-foreground/72 text-[15px] leading-relaxed">
                            {c}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Architectural Decisions */}
                  <div>
                    <p className="gutter-label mb-5">Key Decisions</p>
                    <div className="space-y-6">
                      {project.architecturalDecisions.map((d, i) => (
                        <div key={i}>
                          <p className="text-foreground/82 text-sm font-medium leading-snug mb-1.5">
                            {d.decision}
                          </p>
                          <p className="text-foreground/58 text-[13px] leading-relaxed">
                            {d.rationale}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tradeoffs */}
                  <div>
                    <p className="gutter-label mb-5">Tradeoffs</p>
                    <div className="space-y-6">
                      {project.tradeoffs.map((t, i) => (
                        <div key={i}>
                          <p className="text-foreground/82 text-sm font-medium leading-snug mb-1.5">
                            {t.choice}
                          </p>
                          <p className="text-foreground/58 text-[13px] leading-relaxed">
                            {t.tradeoff}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
