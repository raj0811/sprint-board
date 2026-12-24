"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Fades its content up the first time it scrolls into view. The styles are in globals.css. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.reveal = "shown";
      observer.disconnect();
    }, { threshold: 0.1 });
    observer.observe(element);
    return () => { observer.disconnect(); delete element.dataset.reveal; };
  }, []);

  return <div ref={ref} className={className} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>{children}</div>;
}
