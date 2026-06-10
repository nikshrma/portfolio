"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavHref = (typeof navItems)[number]["href"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavHref>(navItems[0].href);

  useEffect(() => {
    const getActiveSection = () => {
      // Check if user has scrolled to the bottom of the page
      if (
        Math.ceil(window.innerHeight + window.scrollY) >=
        document.documentElement.scrollHeight - 50
      ) {
        setActiveSection(navItems[navItems.length - 1].href);
        return;
      }

      const scrollPosition = window.scrollY + 120;
      const sections = navItems
        .map((item) => {
          const element = document.querySelector<HTMLElement>(item.href);

          return element
            ? {
                href: item.href,
                top: element.offsetTop
              }
            : null;
        })
        .filter((section): section is { href: NavHref; top: number } =>
          Boolean(section)
        );

      const currentSection = sections
        .filter((section) => section.top <= scrollPosition)
        .at(-1);

      setActiveSection(currentSection?.href ?? navItems[0].href);
    };

    getActiveSection();
    window.addEventListener("scroll", getActiveSection, { passive: true });
    window.addEventListener("resize", getActiveSection);

    return () => {
      window.removeEventListener("scroll", getActiveSection);
      window.removeEventListener("resize", getActiveSection);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur">
      <nav className="container flex h-16 items-center justify-between">
        <a href="#home" className="font-mono text-sm font-semibold text-white">
          {profile.username}
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Button 
              key={item.href} 
              asChild 
              variant="ghost" 
              size="sm"
              className={cn(
                "rounded-full transition-all duration-300",
                activeSection === item.href
                  ? "bg-blue-500/10 font-medium text-blue-200"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <a href={item.href}>
                {item.label}
              </a>
            </Button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Toggle navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-slate-200 md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container grid gap-1 py-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm transition-all duration-300",
                  activeSection === item.href
                    ? "bg-blue-500/10 font-medium text-blue-200"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
