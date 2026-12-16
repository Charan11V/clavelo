"use client";

import { useEffect, useState } from "react";
import { cta, nav } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const lightBar = scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        lightBar
          ? "border-b border-sand bg-paper/90 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
        open && "bg-ink",
      )}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo tone={lightBar ? "dark" : "light"} linked />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm tracking-tight transition-colors",
                lightBar
                  ? "text-mute hover:text-ink"
                  : "text-mute-light hover:text-paper",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            href={cta.href}
            onClick={() => setOpen(false)}
            className="px-3.5 py-2 text-[13px] sm:px-5 sm:py-3 sm:text-sm"
          >
            <span className="sm:hidden">Book a call</span>
            <span className="hidden sm:inline">{cta.label}</span>
          </Button>
          <button
            type="button"
            className={cn(
              "grid size-10 place-items-center rounded-full border lg:hidden",
              lightBar
                ? "border-sand text-ink"
                : "border-white/15 text-paper",
            )}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-px bg-current transition duration-300",
                  open && "top-[6px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 top-[6px] h-px bg-current transition duration-300",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 top-3 h-px bg-current transition duration-300",
                  open && "top-[6px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        inert={!open}
        className={cn(
          "fixed inset-x-0 bottom-0 top-[4.25rem] z-40 flex flex-col bg-ink px-6 py-8 transition duration-300 lg:hidden",
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <ul className="flex flex-col gap-2">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-2 py-3 font-display text-4xl font-semibold tracking-[-0.04em] text-paper"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <Button href={cta.href} className="w-full" onClick={() => setOpen(false)}>
            {cta.label}
          </Button>
        </div>
      </nav>
    </header>
  );
}
