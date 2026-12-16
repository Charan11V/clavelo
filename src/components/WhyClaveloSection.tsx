import { cta, why } from "@/content/site";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { Container, SectionIntro } from "@/components/Section";

export function WhyClaveloSection() {
  return (
    <section id="why-clavelo" className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
      <div
        className="pointer-events-none absolute right-0 top-0 size-80 rounded-full bg-tide/10 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              index={why.index}
              eyebrow={why.eyebrow}
              title={why.title}
              body={why.body}
              tone="dark"
            />
            <Button href={cta.href} className="shrink-0 self-start lg:mb-1">
              {cta.label}
            </Button>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {why.benefits.map((benefit, index) => (
            <li
              key={benefit.title}
              className="rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-white/20 hover:bg-white/[0.05]"
            >
              <p className="font-mono text-xs tracking-[0.16em] text-cobalt-bright">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em]">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mute-light">{benefit.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
