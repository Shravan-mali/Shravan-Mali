import { useEffect } from "react";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.__smoothScrollTo = (y) => window.scrollTo(0, y);
      return () => {
        delete window.__smoothScrollTo;
      };
    }

    let target = window.scrollY;
    let current = window.scrollY;
    let rafId = null;
    let active = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        active = false;
        rafId = null;
        return;
      }
      current += diff * 0.11;
      window.scrollTo(0, current);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!active) {
        active = true;
        current = window.scrollY;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.body.style.overflow === "hidden") return;
      const limit = maxScroll();
      const delta = e.deltaY;
      const isWheelStep = Math.abs(delta) >= 80 || e.deltaMode === 1;
      target = clamp(target + delta * (isWheelStep ? 1.4 : 1.1), 0, limit);
      e.preventDefault();
      start();
    };

    const onKeyDown = (e) => {
      if (document.body.style.overflow === "hidden") return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      const limit = maxScroll();
      let handled = false;
      switch (e.key) {
        case "ArrowDown":
          target = clamp(target + 120, 0, limit);
          handled = true;
          break;
        case "ArrowUp":
          target = clamp(target - 120, 0, limit);
          handled = true;
          break;
        case "PageDown":
          target = clamp(target + window.innerHeight * 0.8, 0, limit);
          handled = true;
          break;
        case "PageUp":
          target = clamp(target - window.innerHeight * 0.8, 0, limit);
          handled = true;
          break;
        case "Home":
          target = 0;
          handled = true;
          break;
        case "End":
          target = limit;
          handled = true;
          break;
        default:
          break;
      }
      if (handled) {
        e.preventDefault();
        start();
      }
    };

    const onScroll = () => {
      if (!active) {
        target = window.scrollY;
        current = window.scrollY;
      }
    };

    window.__smoothScrollTo = (y, instant = false) => {
      const next = clamp(y, 0, maxScroll());
      target = next;
      if (instant) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        active = false;
        current = next;
        window.scrollTo({ top: next, left: 0, behavior: "instant" });
        return;
      }
      start();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      delete window.__smoothScrollTo;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return children;
}
