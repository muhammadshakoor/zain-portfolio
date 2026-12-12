"use client";

// Elements with class "rv" fade up once when they scroll into view (styles in globals.css).
// Runs again on every page change. Visitors who turn on "reduce motion" see everything at once.
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".rv:not(.in)"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }

    // Anything already above the bottom of the screen (e.g. after a jump to #services) shows at once
    function showVisible() {
      const limit = window.innerHeight + 60;
      items.forEach((el) => {
        if (!el.classList.contains("in") && el.getBoundingClientRect().top <= limit) el.classList.add("in");
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target); // only animate once
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" },
    );
    items.forEach((el) => observer.observe(el));

    const showAll = () => items.forEach((el) => el.classList.add("in"));
    const onHash = () => setTimeout(showVisible, 50);
    window.addEventListener("scroll", showVisible, { passive: true });
    window.addEventListener("hashchange", onHash);
    window.addEventListener("beforeprint", showAll);
    showVisible();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", showVisible);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("beforeprint", showAll);
    };
  }, [pathname]);

  return null;
}
