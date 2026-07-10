// MoreProjects — Quiet Modernism
// Scalable section for smaller projects.
// Editorial table layout with engineering journal voice.

import { smallProjects } from "@/data/projects";
import EditorialHeading from "@/components/EditorialHeading";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewportOptions } from "@/hooks/useScrollReveal";

function ExternalLinkIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 10L10 2M10 2H5M10 2V7" />
    </svg>
  );
}

export default function MoreProjects() {
  return (
    <section className="relative overflow-hidden bg-secondary/20 pt-[clamp(64px,7vw,104px)] pb-[clamp(80px,9vw,132px)]">
      <div className="container relative z-10">
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-14 md:mb-16"
        >
          <span className="gutter-label">Additional Work</span>
          <hr className="rule mt-4" />
        </motion.div>

        {/* Asymmetric header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-14"
        >
          <motion.div
            variants={staggerItem}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
          >
            <EditorialHeading
              className="font-display text-foreground"
              style={{ fontSize: "clamp(30px, 4.5vw, 52px)" }}
            >
              Smaller
              <br />
              <em className="not-italic text-foreground/30">Experiments</em>
            </EditorialHeading>
            <p className="text-foreground/58 text-[15px] max-w-xs md:text-right">
              Projects built to understand specific systems and patterns.
            </p>
          </motion.div>
        </motion.div>

        {/* Table-like layout */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="space-y-0"
        >
          {/* Header row */}
          <div className="hidden md:grid grid-cols-[2fr_3fr_2fr_auto] gap-8 pb-4 border-b border-border/40">
            <span className="gutter-label">Project</span>
            <span className="gutter-label">Description</span>
            <span className="gutter-label">Stack</span>
            <span className="gutter-label">Links</span>
          </div>

          {/* Project rows */}
          {smallProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              className="grid md:grid-cols-[2fr_3fr_2fr_auto] gap-6 md:gap-8 py-8 border-b border-border/25 group"
            >
              <div>
                <p className="text-foreground/80 font-medium text-sm group-hover:text-primary transition-colors duration-200">
                  {project.title}
                </p>
              </div>
              <p className="text-foreground/66 text-[15px] leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-x-2 gap-y-1 items-start">
                {project.technologies.map((tech, ti) => (
                  <span key={tech} className="flex items-center gap-2">
                    <span className="font-mono-code text-xs text-foreground/64">{tech}</span>
                    {ti < project.technologies.length - 1 && (
                      <span className="text-foreground/15 text-xs">·</span>
                    )}
                  </span>
                ))}
              </div>
              <div className="flex items-start gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono-code text-[11px] tracking-wide text-foreground/40 hover:text-foreground focus-visible:text-foreground transition-colors duration-200"
                >
                  GitHub <ExternalLinkIcon />
                </a>
                {project.isLive && project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 font-mono-code text-[11px] tracking-wide text-foreground/40 hover:text-foreground focus-visible:text-foreground transition-colors duration-200"
                  >
                    Live <ExternalLinkIcon />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
