"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const frames = {
  unveil: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
  "slide-in": [{ opacity: 0, translate: "-2.5rem 0" }, { opacity: 1, translate: "0 0" }],
  appear: [{ opacity: 0 }, { opacity: 1 }],
};

/**
 * The reveals in globals.css are tied to scrolling in CSS alone. Browsers without scroll-driven
 * animations (Firefox, iOS before 26) get the same movement here, played once per element.
 */
export default function RevealFallback() {
  const pathname = usePathname();

  useEffect(() => {
    if (CSS.supports("animation-timeline: view()") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = new Map<Element, Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        waiting.get(target)?.play();
        waiting.delete(target);
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -12% 0px" });

    for (const [name, keyframes] of Object.entries(frames)) {
      for (const element of document.querySelectorAll(`.${name}`)) {
        // Whatever is already on screen stays as it is.
        if (element.getBoundingClientRect().top < innerHeight) continue;
        const animation = element.animate(keyframes, { duration: 900, easing: "cubic-bezier(0.7, 0, 0.15, 1)", fill: "backwards" });
        animation.pause();
        waiting.set(element, animation);
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
      waiting.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
