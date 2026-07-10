// TechnicalWriting — Quiet Modernism
// Engineering journal voice. Asymmetric: sticky intro left, scrolling articles right.
// Blue used as signal for article tags and external links.
// Ghost numeral "06" anchors.

import { articles, writingIntro } from "@/data/articles";
import EditorialHeading from "@/components/EditorialHeading";
import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOptions,
} from "@/hooks/useScrollReveal";

function ExternalLinkIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 10L10 2M10 2H5M10 2V7" />
    </svg>
  );
}

export default function TechnicalWriting() {
  return (
    <section id="writing" className="section-gap relative overflow-hidden">
      {/* Ghost numeral — left, bottom */}
      <div
        className="absolute left-[-3%] bottom-0 ghost-numeral pointer-events-none select-none"
        aria-hidden="true"
      >
        06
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
          <span className="gutter-label">Writing</span>
          <hr className="rule mt-4" />
        </motion.div>

        {/* Two-column: sticky intro + scrolling articles */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid md:grid-cols-[1fr_2fr] gap-16"
        >
          {/* Left: sticky intro */}
          <motion.div variants={staggerItem} className="md:sticky md:top-24 self-start">
            <EditorialHeading
              className="font-display text-foreground leading-tight mb-6"
              style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
            >
              Technical
              <br />
              Writing
            </EditorialHeading>
            <div className="w-8 h-px bg-primary mb-6" />
            <p className="text-foreground/72 text-[15px] leading-relaxed mb-8">
              {writingIntro.description}
            </p>
            <a
              href={writingIntro.platformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono-code text-xs text-primary hover:text-primary/65 transition-colors duration-200"
            >
              Read on {writingIntro.platform} <ExternalLinkIcon />
            </a>
          </motion.div>

          {/* Right: article list */}
          <motion.div variants={staggerItem} className="space-y-0">
            {articles.map((article) => (
              <motion.a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={staggerItem}
                className="block py-8 border-b border-border/30 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  {article.tags.map(tag => (
                    <span
                      key={tag}
                      className="font-mono-code text-xs text-primary/80 bg-primary/15 px-2 py-0.5 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="font-mono-code text-xs text-foreground/20 ml-auto">
                    {article.readingTime}
                  </span>
                </div>
                <h3
                  className="mb-2"
                  style={{ fontSize: "15px" }}
                >
                  <span className="relative inline-block text-foreground/82 font-medium leading-snug transition-[color,font-weight] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-[#1745C2] group-hover:font-semibold dark:group-hover:text-primary dark:group-hover:font-medium after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#1745C2] after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:after:scale-x-100 dark:after:bg-primary">
                    {article.title}
                  </span>
                </h3>
                <p className="text-foreground/64 text-[15px] leading-relaxed">
                  {article.description}
                </p>
                <div className="flex items-center gap-1.5 mt-4 font-mono-code text-xs text-foreground/38 dark:text-foreground/42 transition-colors duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-[#1745C2] dark:group-hover:text-primary/85">
                  Read article <ExternalLinkIcon />
                </div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
