"use client";

import { useEffect } from "react";

export default function ScrollToTop() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    window.history.scrollRestoration = "manual";

    const { hash } = window.location;
    if (hash) {
      // A URL was loaded/shared with a section anchor (e.g. /consult#how-it-works).
      // Scroll to that section instead of forcing the page to the top, and
      // retry shortly after mount — web fonts, images, and entrance
      // animations can shift layout just after first paint, which can throw
      // off the browser's own native hash-scroll on a hard page load.
      const scrollToHash = () => {
        const target = document.getElementById(hash.slice(1));
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      scrollToHash();
      const timer = setTimeout(scrollToHash, 300);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return null;
}
