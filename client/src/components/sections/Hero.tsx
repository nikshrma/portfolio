// Hero — Quiet Modernism
// Typography-only hero. No profile image, no CTA buttons.
// Asymmetric layout: large display text left-offset, small annotations in gutter.
// Communicates engineering curiosity through language, not decoration.

import { profile } from "@/data/profile";
import { social } from "@/data/social";
import { motion } from "framer-motion";

const GITHUB = social.find((s) => s.label === "GitHub");
const DEVTO = social.find((s) => s.label === "Dev.to");

const easing = [0.23, 1, 0.32, 1] as const;

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Ghost background initials */}
      <div
        className="absolute right-[-2%] top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: "clamp(200px, 28vw, 400px)",
          lineHeight: 1,
          opacity: "var(--ghost-numeral-opacity)",
          color: "var(--foreground)",
          letterSpacing: "-0.04em",
          userSelect: "none",
        }}
      >
        NS
      </div>

      <div className="container relative z-10 pt-24 pb-16">
        {/* Gutter annotation */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: easing }}
          className="mb-10"
        >
          <span className="gutter-label">
            {profile.role} · {profile.roleSecondary}
          </span>
        </motion.div>

        {/* Main display heading */}
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: easing }}
            className="font-display text-foreground leading-[0.92] tracking-tight"
            style={{ fontSize: "clamp(52px, 9vw, 108px)" }}
          >
            Building systems
            <br />
            <span className="text-foreground/35">from the</span>
            <br />
            socket up.
          </motion.h1>

          {/* Subtext — two columns on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: easing }}
            className="grid md:grid-cols-2 gap-8 mt-12 max-w-3xl"
          >
            <p
              className="text-foreground/78 leading-relaxed"
              style={{ fontSize: "16px" }}
            >
              {profile.description}
            </p>
            <p className="text-foreground/62 leading-relaxed text-sm">
              I study how software works beneath the surface, not just how to
              use it, but why it behaves the way it does under load, across
              networks, and at scale.
            </p>
          </motion.div>

          {/* Minimal links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65, ease: easing }}
            className="flex items-center gap-8 mt-14"
          >
            {GITHUB && (
              <a
                href={GITHUB.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-code text-xs tracking-wider uppercase text-foreground/38 hover:text-primary transition-colors duration-200 link-underline"
              >
                GitHub
              </a>
            )}
            {DEVTO && (
              <a
                href={DEVTO.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-code text-xs tracking-wider uppercase text-foreground/38 hover:text-primary transition-colors duration-200 link-underline"
              >
                Dev.to
              </a>
            )}
            <a
              href="#projects"
              className="font-mono-code text-xs tracking-wider uppercase text-foreground/38 hover:text-foreground/70 transition-colors duration-200 link-underline"
            >
              View Work ↓
            </a>
          </motion.div>
        </div>

        {/* Bottom rule with metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-24 flex items-end justify-between"
        >
          <hr className="rule flex-1 mr-8" />
          <div className="flex flex-col items-end gap-1">
            <span className="gutter-label">{profile.username}</span>
            <span className="gutter-label opacity-50">{profile.website}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
