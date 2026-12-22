"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const KEY = "hb_trail_v1";
const MAX = 15;

// Remembers the last pages this visitor opened on your site (stored only in their browser,
// and sent to you inside the quote email when they submit the form).
export function readTrail() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || { first: null, ref: "", pages: [] };
  } catch {
    return { first: null, ref: "", pages: [] };
  }
}

export default function PageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const trail = readTrail();
      const now = Date.now();
      if (!trail.first) {
        trail.first = now;
        trail.ref = document.referrer || "";
        trail.landing = location.href;
      }
      const last = trail.pages[trail.pages.length - 1];
      if (!last || last.u !== location.href) {
        trail.pages.push({ u: location.href, d: document.title, t: now });
      }
      trail.pages = trail.pages.slice(-MAX);
      localStorage.setItem(KEY, JSON.stringify(trail));
    } catch {
      /* storage blocked - ignore */
    }
  }, [pathname]);

  return null;
}
