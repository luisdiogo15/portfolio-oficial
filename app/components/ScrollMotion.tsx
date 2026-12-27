"use client";
import { useEffect } from "react";

export function ScrollMotion() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    elements.forEach(el => {
      el.classList.add("will-reveal");
      observer.observe(el);
    });
    function reduceMotion(e: MediaQueryListEvent) {
      if (e.matches) {
        elements.forEach(el => el.classList.remove("will-reveal"));
        observer.disconnect();
      }
    }
    motion.addEventListener("change", reduceMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", reduceMotion);
      elements.forEach(el => el.classList.remove("will-reveal"));
    };
  }, []);
  return null;
}
