import { cta, hero } from "@/content/site";
import { Button } from "@/components/Button";
import { ClarityPath } from "@/components/ClarityPath";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-paper">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 top-0 size-[28rem] rounded-full bg-cobalt/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 top-32 size-80 rounded-full bg-tide/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-svh w-full max-w-6xl items-center gap-14 px-5 py-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-32">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-cobalt-bright" aria-hidden="true" />
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-cobalt-bright">
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="mt-6 font-display text-[clamp(3rem,7vw,5.6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
            {hero.lines.map((line) =>
              line.accent ? (
                <span
                  key={line.text}
                  className="block bg-gradient-to-r from-white via-[#c5d4ff] to-[#8eefe0] bg-clip-text text-transparent"
                >
                  {line.text}
                </span>
              ) : (
                <span key={line.text} className="block">
                  {line.text}
                </span>
              ),
            )}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-mute-light text-pretty sm:text-lg">
            {hero.sub}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={cta.href}>{cta.label}</Button>
            <Button href={hero.secondaryHref} variant="secondary" onDark>
              {hero.secondaryCta}
            </Button>
          </div>

          <p className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-mute-light">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-tide" aria-hidden="true" />
            {hero.trust}
          </p>
        </div>

        <ClarityPath />
      </div>
    </section>
  );
}
