"use client";

import { countEvent } from "./SiteAnalytics";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { siteMeta } from "@/content/site";

export function ScrollDepthAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (location.origin !== siteMeta.url) return;
    const reached = new Set<number>();
    let frame: number | undefined;

    function measure() {
      frame = undefined;
      const pageHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;
      // Require real scrolling; short pages and initial viewport exposure aren't scrolls.
      if (document.visibilityState !== "visible" || window.scrollY <= 0 || pageHeight <= viewportHeight) return;
      const percent = Math.min(100, ((window.scrollY + viewportHeight) / pageHeight) * 100);
      for (const threshold of [25, 50, 75, 90]) {
        if (percent >= threshold && !reached.has(threshold)) {
          reached.add(threshold);
          countEvent("scroll", String(threshold));
        }
      }
    }

    function onScroll() {
      if (frame === undefined) frame = window.requestAnimationFrame(measure);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [pathname]); // Reset milestones for each client-side page navigation.

  return null;
}
