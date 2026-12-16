import { comparison } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { Container, SectionIntro } from "@/components/Section";

export function ComparisonSection() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
      <div
        className="pointer-events-none absolute -left-20 top-10 size-72 rounded-full bg-cobalt/15 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal>
          <SectionIntro
            index={comparison.index}
            eyebrow={comparison.eyebrow}
            title={comparison.title}
            body={comparison.body}
            tone="dark"
          />
        </Reveal>

        <ul className="mt-10 grid gap-x-10 gap-y-3 md:grid-cols-2">
          {comparison.problems.map((problem) => (
            <li
              key={problem}
              className="border-t border-white/10 pt-3 text-sm leading-snug text-mute-light"
            >
              {problem}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7 md:p-8">
              <h3 className="font-display text-2xl tracking-tight text-mute-light">
                {comparison.traditional.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {comparison.traditional.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-mute-light md:text-base">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-white/30" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="h-full rounded-[1.75rem] border border-cobalt/40 bg-gradient-to-b from-cobalt/20 to-white/[0.03] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:p-8">
              <h3 className="font-display text-2xl tracking-tight">{comparison.clavelo.title}</h3>
              <ul className="mt-6 space-y-4">
                {comparison.clavelo.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-paper md:text-base">
                    <span className="mt-1 text-cobalt-bright" aria-hidden="true">
                      <svg viewBox="0 0 16 16" className="size-4">
                        <path
                          d="M3 8.5 6.2 11.5 13 4.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <p className="mt-8 font-display text-xl tracking-tight text-paper md:text-2xl">
          {comparison.close}
        </p>
      </Container>
    </section>
  );
}
