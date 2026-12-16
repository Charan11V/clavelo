"use client";

import { useState } from "react";
import { faqs } from "@/content/site";
import { cn } from "@/lib/cn";
import { Container, SectionLabel } from "@/components/Section";

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-sand/35 py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionLabel index="09">FAQ</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2.15rem,4.4vw,3.55rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance">
              Straight answers before the call.
            </h2>
          </div>

          <div className="border-t border-sand">
            {faqs.map((item, index) => {
              const isOpen = open === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <div key={item.question} className="border-b border-sand">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-6 rounded-lg py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
                    >
                      <span className="font-display text-lg font-semibold tracking-[-0.03em] md:text-xl">
                        {item.question}
                      </span>
                      <span
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-full border transition duration-300",
                          isOpen
                            ? "border-ink bg-ink text-paper"
                            : "border-sand bg-paper-raised text-ink",
                        )}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 16 16" className={cn("size-3.5 transition duration-300", isOpen && "rotate-45")}>
                          <path
                            d="M8 2.5v11M2.5 8h11"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden" inert={!isOpen} aria-hidden={!isOpen}>
                      <p className="max-w-2xl pb-5 text-sm leading-relaxed text-mute md:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
