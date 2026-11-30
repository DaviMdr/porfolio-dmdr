import { useLayoutEffect, type CSSProperties } from "react";

export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

export function useScrollReveal(enabled: boolean, watch: unknown) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove("reveal-ready");
      return;
    }

    const nodes = [...document.querySelectorAll<HTMLElement>(".reveal")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    const limit = window.innerHeight * 0.92;
    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      if (rect.top < limit && rect.bottom > 32) node.classList.add("is-in");
      else observer.observe(node);
    }

    root.classList.add("reveal-ready");
    return () => observer.disconnect();
  }, [enabled, watch]);
}
