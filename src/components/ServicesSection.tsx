import { cta, services } from "@/content/site";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { Container, SectionIntro } from "@/components/Section";

export function ServicesSection() {
  return (
    <section id="services" className="bg-sand/40 py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionIntro
            index={services.index}
            eyebrow={services.eyebrow}
            title={services.title}
            body={services.body}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {services.categories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.06} className="h-full">
              <article className="h-full rounded-[1.75rem] border border-sand bg-paper-raised p-7 md:p-8">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.04em]">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mute md:text-base">
                  {category.body}
                </p>
                <ul className="mt-6 space-y-3.5">
                  {category.items.map((item) => (
                    <li key={item.name} className="grid gap-1 border-t border-sand pt-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                      <p className="text-sm font-medium text-ink">{item.name}</p>
                      <p className="text-sm leading-relaxed text-mute">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <article className="relative mt-4 overflow-hidden rounded-[1.75rem] bg-ink text-paper">
            <div
              className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-cobalt/30 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 p-7 md:grid-cols-[1.15fr_0.85fr] md:p-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cobalt-bright">
                  {services.sprint.kicker}
                </p>
                <h3 className="mt-3 font-display text-4xl font-semibold tracking-[-0.045em] text-balance">
                  {services.sprint.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-mute-light md:text-base">
                  {services.sprint.body}
                </p>
                <div className="mt-7">
                  <Button href={cta.href}>{cta.label}</Button>
                </div>
              </div>
              <ul className="space-y-3 md:pt-8">
                {services.sprint.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-paper"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
