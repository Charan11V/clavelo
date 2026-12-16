import { cta, ctaBand } from "@/content/site";
import { Button } from "@/components/Button";
import { Container } from "@/components/Section";

export function CtaSection() {
  return (
    <section className="bg-paper pb-4 pt-4 md:pb-8" aria-label="Call to action">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center text-paper sm:px-12 md:py-24">
          <div
            className="pointer-events-none absolute left-1/2 top-0 size-72 -translate-x-1/2 rounded-full bg-cobalt/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance">
              {ctaBand.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-mute-light text-pretty md:text-lg">
              {ctaBand.body}
            </p>
            <div className="mt-8 flex justify-center">
              <Button href={cta.href}>{cta.label}</Button>
            </div>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-mute-light">
              {ctaBand.note}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
