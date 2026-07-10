// About — Quiet Modernism
// Engineering journal voice. Asymmetric compositions throughout.
// Sections: Background, Engineering Philosophy, Current Focus, Interests
// Ghost numeral "01" anchors.

import { whoIAm, philosophyPrinciples } from "@/data/philosophy";
import { currentlyLearning } from "@/data/learning";
import { interests } from "@/data/interests";
import EditorialHeading from "@/components/EditorialHeading";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOptions,
} from "@/hooks/useScrollReveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden pt-[clamp(80px,9vw,132px)] pb-[clamp(42px,5vw,76px)]"
    >
      {/* Ghost numeral — offset left, bleeds off-screen */}
      <div
        className="absolute left-[-3%] top-8 ghost-numeral pointer-events-none select-none"
        aria-hidden="true"
      >
        01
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
          <span className="gutter-label">Background</span>
          <hr className="rule mt-4" />
        </motion.div>

        {/* ── Background ── */}
        {/* Asymmetric: heading bleeds far left, text in right 2/3 */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-24"
        >
          <motion.div variants={staggerItem} className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
            <div className="md:sticky md:top-28">
              <EditorialHeading
                className="font-display text-foreground leading-tight"
                style={{ fontSize: "clamp(36px, 5.5vw, 60px)" }}
              >
                The
                <br />
                Engineer
              </EditorialHeading>
              <div className="mt-6 w-8 h-px bg-primary" />
            </div>
            <div className="space-y-5">
              {whoIAm.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`leading-relaxed ${i === 0 ? "text-foreground/82" : "text-foreground/70"}`}
                  style={{ fontSize: i === 0 ? "18px" : "16px" }}
                >
                  {p}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-24"
        >
          <motion.div variants={staggerItem}>
            <hr className="rule mb-14" />
            <div className="bg-foreground text-background rounded-sm border border-border/20 px-6 py-10 md:px-10 md:py-12">
              <div className="grid md:grid-cols-[2fr_1fr] gap-12 items-start">
                <div className="space-y-5">
                  {whoIAm.outsideTheCode.map((paragraph, i) => (
                    <p
                      key={i}
                      className={`leading-relaxed ${i === 0 ? "text-background/88" : "text-background/72"}`}
                      style={{ fontSize: i === 0 ? "18px" : "16px" }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="md:text-right">
                  <EditorialHeading
                    align="right"
                    className="font-display leading-tight"
                    style={{ fontSize: "clamp(36px, 5.5vw, 60px)", color: "currentColor" }}
                  >
                    Outside
                    <br />
                    the Code
                  </EditorialHeading>
                  <div className="mt-6 ml-auto w-8 h-px bg-primary" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <hr className="rule mb-24" />

        {/* ── Engineering Philosophy ── */}
        {/* Asymmetric: label + heading in left gutter, principles span full width below */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-24"
        >
          <motion.div variants={staggerItem} className="mb-14">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <span className="gutter-label mb-3 block">Engineering Philosophy</span>
                <EditorialHeading
                  className="font-display text-foreground"
                  style={{ fontSize: "clamp(30px, 4.5vw, 52px)" }}
                >
                  Principles that
                  <br />
                  <em className="not-italic text-foreground/35">have held up</em>
                </EditorialHeading>
              </div>
              <p className="text-foreground/35 text-sm leading-relaxed max-w-xs md:text-right">
                Not rules. Observations that have proven useful enough to keep.
              </p>
            </div>
          </motion.div>

          <div className="space-y-0">
            {philosophyPrinciples.map((principle, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="grid grid-cols-[48px_1fr] md:grid-cols-[48px_1.2fr_2fr] gap-x-6 gap-y-2 py-8 border-b border-border/30 group hover:bg-secondary/20 transition-colors duration-200 rounded-sm -mx-2 px-2"
              >
                {/* Number */}
                <span className="font-mono-code text-xs text-foreground/18 pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* Statement */}
                <p className="text-foreground/82 font-medium leading-snug text-sm md:text-[15px]">
                  {principle.statement}
                </p>
                {/* Elaboration — hidden on mobile, shown on md+ */}
                <p className="hidden md:block text-foreground/38 leading-relaxed text-[15px] col-start-3">
                  {principle.elaboration}
                </p>
                {/* Elaboration on mobile — spans full width */}
                <p className="md:hidden text-foreground/38 leading-relaxed text-[15px] col-start-2">
                  {principle.elaboration}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Current Focus + Interests ── */}
        {/* Asymmetric: focus left (narrow), interests right (wide) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid md:grid-cols-[1fr_1.6fr] gap-16"
        >
          {/* Current Focus */}
          <motion.div variants={staggerItem}>
            <span className="gutter-label mb-6 block">Observability Stack</span>
            <p className="text-foreground/40 text-[15px] leading-relaxed mb-8">
              Currently instrumenting systems with the Grafana stack — learning what production software actually looks like from the inside.
            </p>
            <div className="space-y-5">
              {currentlyLearning.map(item => (
                <div key={item.name} className="flex items-start gap-4 group">
                  <span className="font-mono-code text-xs text-primary mt-0.5 shrink-0 group-hover:translate-x-0.5 transition-transform duration-200">→</span>
                  <div>
                    <p className="text-foreground/80 font-medium text-sm">{item.name}</p>
                    <p className="text-foreground/38 text-[13px] mt-0.5 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Interests */}
          <motion.div variants={staggerItem}>
            <span className="gutter-label mb-6 block">Systems Interests</span>
            <div className="space-y-0">
              {interests.map((interest, i) => (
                <div
                  key={interest.name}
                  className="flex items-start gap-6 py-5 border-b border-border/25 group"
                >
                  <span className="font-mono-code text-xs text-foreground/18 mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-foreground/78 font-medium text-sm mb-1 group-hover:text-primary transition-colors duration-200">
                      {interest.name}
                    </p>
                    <p className="text-foreground/38 text-[13px] leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
