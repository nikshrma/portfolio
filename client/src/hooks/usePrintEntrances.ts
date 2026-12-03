import { useEffect, useRef } from "react";
/** Content remains visible without JS; animate only the small pieces entering view. */
export function usePrintEntrances() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          if (media.matches) return;
          const animation = entry.target.animate(
            [
              { opacity: 0.5, translate: "0 18px" },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: 420, easing: "cubic-bezier(.2,.75,.2,1)" },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      },
      { threshold: 0.08 },
    );
    ref.current
      ?.querySelectorAll("[data-arrive]")
      .forEach((element) => observer.observe(element));
    const clear = () => {
      animations.forEach((a) => a.cancel());
      animations.clear();
    };
    media.addEventListener("change", clear);
    return () => {
      observer.disconnect();
      clear();
      media.removeEventListener("change", clear);
    };
  }, []);
  return ref;
}
