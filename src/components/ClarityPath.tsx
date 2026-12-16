"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { clarityPath, heroMetrics } from "@/content/site";
import { cn } from "@/lib/cn";

export function ClarityPath() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState<number | null>(null);
  const current = pinned ?? active;

  useEffect(() => {
    if (reduce || pinned !== null) return;
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % clarityPath.length);
    }, 1700);
    return () => window.clearInterval(id);
  }, [pinned, reduce]);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
      className="relative"
    >
      <div
        className="pointer-events-none absolute -inset-8 rounded-full bg-cobalt/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d1017]/85 p-4 shadow-[0_30px_80px_-36px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-5">
        <div className="flex items-center justify-between gap-3 px-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute-light">
            Clarity path
          </p>
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-tide">
            <span className="size-1.5 rounded-full bg-tide" aria-hidden="true" />
            In motion
          </p>
        </div>

        <ol className="relative mt-4" aria-label="From idea to scale">
          <div
            className="absolute bottom-3 left-[22px] top-3 w-px bg-white/10"
            aria-hidden="true"
          >
            <motion.div
              className="w-px origin-top bg-gradient-to-b from-cobalt-bright to-tide"
              animate={{ height: `${((current + 1) / clarityPath.length) * 100}%` }}
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {clarityPath.map((stage, index) => {
            const selected = current === index;
            return (
              <li key={stage.title}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onMouseEnter={() => setPinned(index)}
                  onMouseLeave={() => setPinned(null)}
                  onFocus={() => setPinned(index)}
                  onBlur={() => setPinned(null)}
                  onClick={() =>
                    setPinned((value) => (value === index ? null : index))
                  }
                  className="relative flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left sm:gap-4 sm:px-2.5 sm:py-2.5"
                >
                  {selected ? (
                    <motion.span
                      layoutId={reduce ? undefined : "stage-highlight"}
                      className="absolute inset-0 rounded-2xl bg-white/[0.06]"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  ) : null}
                  <span
                    className={cn(
                      "relative z-10 grid size-7 shrink-0 place-items-center rounded-full border font-mono text-[10px]",
                      selected
                        ? "border-cobalt bg-cobalt text-white"
                        : "border-white/15 bg-ink text-mute-light",
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="relative z-10 min-w-0">
                    <span
                      className={cn(
                        "block font-display text-base tracking-tight sm:text-lg",
                        selected ? "text-paper" : "text-mute-light",
                      )}
                    >
                      {stage.title}
                    </span>
                    <span className="block text-xs text-mute-light/80 sm:text-sm">
                      {stage.detail}
                    </span>
                  </span>
                  <span className="relative z-10 ml-auto hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mute-light sm:block">
                    {stage.tag}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <dl className="mt-3 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-4">
          {heroMetrics.map((metric) => (
            <div key={metric.value} className="px-2 sm:px-3">
              <dt className="font-display text-sm leading-tight tracking-tight text-paper sm:text-base">
                {metric.value}
              </dt>
              <dd className="mt-1 text-[11px] leading-snug text-mute-light">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
  );
}
