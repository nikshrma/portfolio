// Skills — Quiet Modernism
// Grouped by domain, NOT a grid of badges.
// Asymmetric: heading offset, categories in editorial table format.
// Ghost numeral "02" anchors.

import { skillGroups } from "@/data/skills";
import EditorialHeading from "@/components/EditorialHeading";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOptions,
} from "@/hooks/useScrollReveal";

export default function Skills() {
  return (
    <section className="relative overflow-hidden bg-secondary/25 pt-[clamp(46px,5.4vw,84px)] pb-[clamp(80px,9vw,132px)]">
      {/* Ghost numeral — right side */}
      <div
        className="absolute right-[-2%] bottom-8 ghost-numeral pointer-events-none select-none"
        aria-hidden="true"
      >
        02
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
          <span className="gutter-label">Craft</span>
          <hr className="rule mt-4" />
        </motion.div>

        {/* Asymmetric header: large heading left, description far right */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-14 md:mb-16"
        >
          <motion.div
            variants={staggerItem}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <EditorialHeading
              className="font-display text-foreground"
              style={{ fontSize: "clamp(36px, 5.5vw, 64px)" }}
            >
              Technologies
              <br />
              <em className="not-italic text-foreground/30">&amp; Tools</em>
            </EditorialHeading>
            <p className="text-foreground/38 text-sm leading-relaxed max-w-xs md:text-right">
              Grouped by domain. The categories reflect how I think about the stack, not alphabetical order.
            </p>
          </motion.div>
        </motion.div>

        {/* Skills table — editorial row format */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="space-y-0"
        >
          {/* Column headers */}
          <div className="hidden md:grid grid-cols-[160px_1fr_2fr] gap-8 pb-4 border-b border-border/40">
            <span className="gutter-label">Domain</span>
            <span className="gutter-label">Context</span>
            <span className="gutter-label">Technologies</span>
          </div>

          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              variants={staggerItem}
              className="grid grid-cols-1 md:grid-cols-[160px_1fr_2fr] gap-3 md:gap-4 py-5 border-b border-border/25 group"
            >
              {/* Category */}
              <div className="flex items-start gap-2.5 md:gap-0">
                <span className="font-mono-code text-xs text-foreground/18 mt-0.5 md:hidden">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className={`font-medium text-sm ${group.category === "Currently Exploring" ? "text-primary/70" : "text-foreground/75"}`}>
                  {group.category}
                </p>
              </div>

              {/* Description */}
              <p className="text-foreground/58 text-sm leading-relaxed md:pl-0">
                {group.description}
              </p>

              {/* Skills — inline with separators */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                {group.skills.map((skill, si) => (
                  <span key={skill} className="flex items-center gap-2.5">
                    <span
                      className={`text-sm ${
                        group.category === "Currently Exploring"
                          ? "text-primary/75"
                          : "text-foreground/78"
                      }`}
                    >
                      {skill}
                    </span>
                    {si < group.skills.length - 1 && (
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
