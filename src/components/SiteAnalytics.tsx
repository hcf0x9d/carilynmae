"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { excludesVisits } from "@/lib/analyticsExclusion";
import { siteMeta } from "@/content/site";

export function countEvent(event: string, item = "") {
  // Check each event so opening the dashboard also excludes other open tabs.
  if (location.origin !== siteMeta.url || excludesVisits(document.cookie)) return;
  const body = JSON.stringify({ event, item, page: location.pathname });
  void fetch("/events", {
    method: "POST", body, keepalive: true, credentials: "omit",
    referrerPolicy: "origin", headers: { "Content-Type": "application/json" }
  }).catch(() => {});
}

export function SiteAnalytics() {
  const pathname = usePathname();
  useEffect(() => {
    if (location.origin !== siteMeta.url) return;
    countEvent("view");
    const played = new WeakSet<HTMLAudioElement>();
    function play(e: Event) {
      const audio = e.target;
      if (!(audio instanceof HTMLAudioElement) || !audio.dataset.sampleTitle || played.has(audio)) return;
      played.add(audio);
      countEvent("play", new URL(audio.currentSrc || audio.src).pathname);
    }
    function ended(e: Event) {
      if (e.target instanceof HTMLAudioElement) played.delete(e.target);
    }
    function click(e: MouseEvent) {
      if (e.type === "auxclick" && e.button !== 1) return;
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      if (link.protocol === "mailto:") countEvent("email");
      if (link.dataset.bookId && /(^|\.)audible\.com$/.test(link.hostname)) countEvent("audible", link.dataset.bookId);
    }
    document.addEventListener("playing", play, true);
    document.addEventListener("ended", ended, true);
    document.addEventListener("click", click);
    document.addEventListener("auxclick", click);
    return () => {
      document.removeEventListener("playing", play, true);
      document.removeEventListener("ended", ended, true);
      document.removeEventListener("click", click);
      document.removeEventListener("auxclick", click);
    };
  }, [pathname]);
  return null;
}
