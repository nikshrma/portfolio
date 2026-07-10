// EngineeringNotebook — Quiet Modernism
// Unique section: feels like a research log / field notes.
// Asymmetric layout with category signal in blue.
// Different visual rhythm from the rest of the portfolio.

import { notebookEntries } from "@/data/notebook";
import EditorialHeading from "@/components/EditorialHeading";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOptions,
} from "@/hooks/useScrollReveal";

const CATEGORY_LABELS: Record<string, string> = {
  benchmarking: "Benchmarking",
  observability: "Observability",
  profiling: "Profiling",
  infrastructure: "Infrastructure",
  experiment: "Experiment",
};

export default function EngineeringNotebook() {
  return (
    <section className="section-gap relative overflow-hidden">
      {/* Ghost numeral — right */}
      <div
        className="absolute right-[-2%] top-0 ghost-numeral pointer-events-none select-none"
        aria-hidden="true"
      >
        05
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
          <span className="gutter-label">Field Notes</span>
          <hr className="rule mt-4" />
        </motion.div>

        {/* Asymmetric intro: heading left (large), context right (small) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-20"
        >
          <motion.div
            variants={staggerItem}
            className="grid md:grid-cols-[1fr_1.8fr] gap-12 items-start"
          >
            <div>
              <EditorialHeading
                className="font-display text-foreground leading-tight"
                style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
              >
                Engineering
                <br />
                <em className="not-italic text-foreground/30">Notebook</em>
              </EditorialHeading>
              <div className="mt-6 w-8 h-px bg-primary" />
            </div>
            <div className="md:pt-4">
              <p className="text-foreground/52 leading-relaxed text-[15px] mb-4">
                Observations from benchmarking experiments, profiling sessions, and infrastructure investigations. These are working notes — documenting what I measured, what I found, and what it changed about how I think.
              </p>
              <p className="text-foreground/30 text-xs font-mono-code">
                Not polished articles. Honest field notes.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Notebook entries — 2-column grid with alternating border */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid md:grid-cols-2 gap-0"
        >
          {notebookEntries.map((entry, i) => (
            <motion.div
              key={entry.id}
              variants={staggerItem}
              className={`py-10 border-b border-border/30 ${
                i % 2 === 0
                  ? "md:pr-12 md:border-r border-border/30"
                  : "md:pl-12"
              }`}
            >
              {/* Entry header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono-code text-xs text-primary bg-primary/12 px-2.5 py-1 rounded-sm">
                  {CATEGORY_LABELS[entry.category]}
                </span>
                <span className="font-mono-code text-xs text-foreground/22">{entry.date}</span>
              </div>

              <h3
                className="text-foreground/85 font-medium leading-snug mb-4"
                style={{ fontSize: "15px" }}
              >
                {entry.title}
              </h3>

              <p className="text-foreground/66 text-[15px] leading-relaxed mb-7">
                {entry.description}
              </p>

              {/* Findings — numbered observations */}
              <div className="space-y-0 mb-7">
                <p className="gutter-label mb-4">Observations</p>
                {entry.findings.map((finding, fi) => (
                  <div key={fi} className="flex items-start gap-4 py-2.5 border-b border-border/20 last:border-b-0">
                    <span className="font-mono-code text-xs text-primary/75 mt-0.5 shrink-0">
                      {String(fi + 1).padStart(2, "0")}
                    </span>
                    <p className="text-foreground/72 text-[15px] leading-relaxed">{finding}</p>
                  </div>
                ))}
              </div>

              {/* Tools */}
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {entry.tools.map((tool, ti) => (
                  <span key={tool} className="flex items-center gap-3">
                    <span className="font-mono-code text-xs text-foreground/54">{tool}</span>
                    {ti < entry.tools.length - 1 && (
                      <span className="text-foreground/15 text-xs">·</span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
