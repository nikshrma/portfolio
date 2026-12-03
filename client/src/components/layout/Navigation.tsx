import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { useTheme } from "@/contexts/ThemeContext";
const links = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];
export default function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const scroll = () => {
      let next = "";
      for (const link of links) {
        const rect = document.querySelector(link.href)?.getBoundingClientRect();
        if (rect && rect.top <= 150 && rect.bottom > 150) next = link.href;
      }
      setActive(next);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const media = matchMedia("(min-width: 900px)");
    const resize = () => {
      if (media.matches) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    media.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      media.removeEventListener("change", resize);
    };
  }, [open]);
  return (
    <header className="print-navigation" ref={header}>
      <nav aria-label="Main navigation">
        <a className="print-brand" href="#" aria-label="Home">
          <span aria-hidden="true">[–]</span>
          <b>
            {profile.username}
            <i aria-hidden="true">.</i>
          </b>
        </a>
        <div className="print-desktop-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
            >
              <span>{link.label}</span>
            </a>
          ))}
        </div>
        <div className="print-nav-tools">
          <a
            className="print-cv"
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Résumé
          </a>
          <button
            className="print-theme"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <span aria-hidden="true">◐</span>
          </button>
          <button
            className="print-menu-toggle"
            ref={toggle}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-navigation-panel"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true">{open ? "−" : "+"}</span>
          </button>
        </div>
      </nav>
      {open && (
        <div className="print-mobile-links" id="mobile-navigation-panel">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <span aria-hidden="true">✳</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
