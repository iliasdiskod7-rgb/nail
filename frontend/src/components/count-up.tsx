"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `value` the first time it scrolls into view.
 * The server-rendered HTML already holds the final value (SEO, no-JS, screen readers);
 * the animation only runs in the browser and is skipped for reduced motion.
 */
export function CountUp({
  value,
  decimals = 0,
  locale = "el-GR",
  durationMs = 1400,
  className,
}: {
  value: number;
  decimals?: number;
  locale?: string;
  durationMs?: number;
  className?: string;
}) {
  const format = (n: number) =>
    n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => format(value));

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(2, -10 * p); // exponential ease-out
          setDisplay(format(p === 1 ? value : value * eased));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // format is derived from props already listed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, decimals, locale, durationMs]);

  return (
    <span className={className}>
      <span className="sr-only">{format(value)}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {display}
      </span>
    </span>
  );
}
