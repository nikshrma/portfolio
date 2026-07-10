// CurrentlyBuilding — Quiet Modernism
// Full-bleed inverted section (dark background, light text).
// Pulsing "live" indicator signals active work.
// Asymmetric: large title left, context right.

import { currentlyBuilding } from "@/data/projects";
import EditorialHeading from "@/components/EditorialHeading";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOptions,
} from "@/hooks/useScrollReveal";

export default function CurrentlyBuilding() {
  const project = currentlyBuilding[0];
  if (!project) return null;

  return (
    <section className="section-gap relative bg-foreground text-background overflow-hidden">
      {/* Ghost numeral — inverted, right side */}
      <div
        className="absolute right-[-2%] top-0 pointer-events-none select-none"
        aria-hidden="true"
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: "clamp(120px, 16vw, 200px)",
          lineHeight: 1,
          opacity: "var(--ghost-numeral-opacity)",
          color: "currentColor",
          userSelect: "none",
        }}
      >
        04
      </div>

      <div className="container relative z-10">
        {/* Section label with live indicator */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-14 md:mb-16 flex items-center gap-4"
        >
          {/* Pulsing dot — blue signal */}
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-70" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span
            className="font-mono-code text-xs tracking-widest uppercase"
            style={{ color: "currentColor", opacity: 0.45 }}
          >
            Active Development
          </span>
          <hr
            className="flex-1 border-0 border-t"
            style={{ borderColor: "rgba(255,255,255,0.12)" }}
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {/* Asymmetric: large title left, description + stack right */}
          <motion.div
            variants={staggerItem}
            className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-start mb-16"
          >
            <div>
              <EditorialHeading
                className="font-display leading-tight"
                style={{
                  fontSize: "clamp(52px, 9vw, 100px)",
                  color: "currentColor",
                }}
              >
                {project.title}
              </EditorialHeading>
            </div>
            <div className="md:pt-4">
              <p
                className="leading-relaxed mb-8"
                style={{
                  fontSize: "16px",
                  color: "currentColor",
                  opacity: 0.8,
                }}
              >
                {project.description}
              </p>
              <div className="mb-6">
                <p
                  className="font-mono-code text-xs uppercase tracking-wider mb-3"
                  style={{ opacity: 0.35 }}
                >
                  Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code text-xs px-2.5 py-1 rounded-sm max-md:max-w-full max-md:min-w-0 max-md:whitespace-normal max-md:break-words"
                      style={{
                        border: "1px solid rgba(255,255,255,0.14)",
                        color: "currentColor",
                        opacity: 0.6,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider transition-all duration-300 hover:opacity-100 hover:translate-x-0.5"
                style={{ color: "currentColor", opacity: 0.38 }}
              >
                Follow on GitHub →
              </a>
            </div>
          </motion.div>

          {/* Open engineering problems — horizontal strip */}
          <motion.div variants={staggerItem}>
            <p
              className="font-mono-code text-xs uppercase tracking-wider mb-8"
              style={{ opacity: 0.3 }}
            >
              Open Engineering Problems
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-0">
              {project.challenges.map((challenge, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-4 py-6 pr-6 border-b md:border-b-0 md:border-r last:border-0"
                  style={{
                    borderColor: "rgba(255,255,255,0.1)",
                    backgroundColor: "rgba(255,255,255,0)",
                  }}
                >
                  <span
                    className="font-mono-code text-xs mt-0.5 shrink-0"
                    style={{ opacity: 0.22, color: "currentColor" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ opacity: 0.75, color: "currentColor" }}
                  >
                    {challenge}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
