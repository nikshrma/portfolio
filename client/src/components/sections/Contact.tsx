// Contact — Quiet Modernism
// Extremely minimal. No form.
// Engineering journal voice — specific, not generic.
// Ghost numeral "07" anchors.

import { profile } from "@/data/profile";
import { social } from "@/data/social";
import EditorialHeading from "@/components/EditorialHeading";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOptions } from "@/hooks/useScrollReveal";

const CONTACT_LINKS = [
  ...social.filter(s => ["GitHub", "LinkedIn"].includes(s.label)),
  {
    label: "Email",
    url: `mailto:${profile.email}`,
    handle: profile.email,
    description: "Direct message",
  },
  {
    label: "Resume",
    url: profile.resumeUrl,
    handle: "Download PDF",
    description: "Full CV",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-[clamp(80px,9vw,132px)] pb-5 md:pb-6"
    >
      {/* Ghost numeral */}
      <div
        className="absolute right-[-2%] top-0 ghost-numeral pointer-events-none select-none"
        aria-hidden="true"
      >
        07
      </div>

      <div className="container relative z-10">
        {/* Section label */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-14 md:mb-16"
        >
          <motion.div variants={staggerItem}>
            <span className="gutter-label">Reach Out</span>
            <hr className="rule mt-4" />
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          {/* Asymmetric: large display left, context right */}
          <motion.div
            variants={staggerItem}
            className="grid md:grid-cols-[1.4fr_1fr] gap-10 md:gap-12 mb-16 md:mb-18 items-end"
          >
            <EditorialHeading
              className="font-display text-foreground leading-tight"
              style={{ fontSize: "clamp(40px, 7vw, 80px)" }}
            >
              Interested in
              <br />
              <em className="not-italic text-foreground/30">distributed systems,</em>
              <br />
              backend engineering,
              <br />
              <em className="not-italic text-foreground/30">or infrastructure?</em>
            </EditorialHeading>
            <div>
              <p className="text-foreground/68 text-sm leading-relaxed mb-6">
                I am open to conversations about backend systems, engineering roles, and technical writing collaborations.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-mono-code text-xs text-primary hover:text-primary/70 transition-colors duration-200"
              >
                Send an email →
              </a>
            </div>
          </motion.div>

          {/* Four links — horizontal on desktop */}
          <motion.div
            variants={staggerItem}
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-0 border-t border-border/40"
          >
            {CONTACT_LINKS.map(link => (
              <motion.a
                key={link.label}
                href={link.url}
                target={link.url.startsWith("mailto") || link.url === "#" ? undefined : "_blank"}
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="group relative px-1 py-7 md:px-6 md:py-8 border-b md:border-b-0 md:border-r border-border/25 last:border-r-0 last:border-b-0"
              >
                <span className="absolute left-0 top-4 bottom-4 w-[2px] origin-bottom scale-y-0 bg-primary transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                <p className="gutter-label mb-3">
                  {link.label}
                </p>
                <p className="text-foreground/65 text-sm font-medium group-hover:text-primary transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  {link.handle}
                </p>
                <p className="text-foreground/42 text-xs mt-1 group-hover:text-foreground/55 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  {link.description}
                </p>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mt-14 md:mt-16 pt-8 border-t border-border/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <motion.div variants={staggerItem} className="flex items-center gap-3">
            <svg
              width="20"
              height="20"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-foreground/48"
            >
              <path d="M10 6 L6 6 L6 22 L10 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M18 6 L22 6 L22 22 L18 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="9" y1="14" x2="19" y2="14" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            </svg>
            <span className="font-mono-code text-xs text-foreground/48">{profile.name}</span>
          </motion.div>
          <motion.p variants={staggerItem} className="font-mono-code text-xs text-foreground/42">
            I walk with doubt, but I walk.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
