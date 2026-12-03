import { useEffect, useRef } from "react";

/** A bounded, decorative ink trail. No React updates or animation loop per pointer move. */
export default function InkTrail() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = ref.current;
    const surface = layer?.parentElement;
    if (!layer || !surface) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(pointer: fine)");
    const animations = new Set<Animation>();
    let lastTime = 0;
    let lastX = 0;
    let lastY = 0;
    const clear = () => {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      layer.replaceChildren();
    };
    const move = (event: PointerEvent) => {
      if (reduced.matches || !fine.matches || event.pointerType === "touch")
        return;
      const now = performance.now();
      if (
        now - lastTime < 38 ||
        Math.hypot(event.clientX - lastX, event.clientY - lastY) < 12
      )
        return;
      if (animations.size >= 18) return;
      const bounds = surface.getBoundingClientRect();
      const mark = document.createElement("i");
      mark.style.left = `${event.clientX - bounds.left}px`;
      mark.style.top = `${event.clientY - bounds.top}px`;
      layer.append(mark);
      const angle =
        (Math.atan2(event.clientY - lastY, event.clientX - lastX) * 180) /
        Math.PI;
      const animation = mark.animate(
        [
          {
            opacity: 0.65,
            transform: `translate(-50%, -50%) rotate(${angle - 20}deg) scale(.65)`,
          },
          {
            opacity: 0.5,
            transform: `translate(-36%, -34%) rotate(${angle}deg) scale(1)`,
            offset: 0.3,
          },
          {
            opacity: 0,
            transform: `translate(-25%, -20%) rotate(${angle + 5}deg) scale(.95)`,
          },
        ],
        { duration: 680, easing: "cubic-bezier(.2,.7,.3,1)" },
      );
      animations.add(animation);
      animation.onfinish = () => {
        mark.remove();
        animations.delete(animation);
      };
      lastTime = now;
      lastX = event.clientX;
      lastY = event.clientY;
    };
    surface.addEventListener("pointermove", move, { passive: true });
    reduced.addEventListener("change", clear);
    fine.addEventListener("change", clear);
    window.addEventListener("blur", clear);
    return () => {
      clear();
      surface.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", clear);
      fine.removeEventListener("change", clear);
      window.removeEventListener("blur", clear);
    };
  }, []);
  return <div className="ink-trail" ref={ref} aria-hidden="true" />;
}
