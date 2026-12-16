import { positioning } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { Container, SectionLabel } from "@/components/Section";

function BuildIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
      <path
        d="M12 3.5 20 7.5 12 11.5 4 7.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M4 12 12 16 20 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M4 16.5 12 20.5 20 16.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ValidateIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 5.5v2.2M12 16.3V18.5M5.5 12h2.2M16.3 12H18.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function PositioningSection() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <SectionLabel index={positioning.index}>{positioning.eyebrow}</SectionLabel>
              <h2 className="mt-4 max-w-xl font-display text-[clamp(2.15rem,4.4vw,3.55rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance">
                {positioning.title}
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-mute text-pretty md:text-lg lg:pb-1">
              {positioning.body}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {positioning.pillars.map((pillar, index) => (
            <Reveal key={pillar.key} delay={index * 0.08} className="h-full">
              <article className="h-full overflow-hidden rounded-[1.75rem] border border-sand bg-paper-raised">
                <div
                  className={
                    pillar.key === "build"
                      ? "h-0.5 bg-gradient-to-r from-cobalt to-cobalt-bright"
                      : "h-0.5 bg-gradient-to-r from-tide to-cobalt-bright"
                  }
                />
                <div className="p-7 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-2xl bg-cobalt/10 text-cobalt">
                      {pillar.key === "build" ? <BuildIcon /> : <ValidateIcon />}
                    </span>
                    <h3 className="font-display text-3xl font-semibold tracking-[-0.04em]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-mute md:text-base">
                    {pillar.body}
                  </p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-ink">
                        <span className="size-1.5 shrink-0 rounded-full bg-cobalt" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
