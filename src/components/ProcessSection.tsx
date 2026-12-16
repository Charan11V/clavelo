import { cta, workflow } from "@/content/site";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { Container, SectionIntro } from "@/components/Section";

export function ProcessSection() {
  return (
    <section id="how-it-works" className="bg-paper py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionIntro
            index={workflow.index}
            eyebrow={workflow.eyebrow}
            title={workflow.title}
            body={workflow.body}
          />
        </Reveal>

        <ol className="relative mt-12 space-y-4">
          <div
            className="absolute bottom-6 left-[1.35rem] top-6 hidden w-px bg-sand sm:block"
            aria-hidden="true"
          />
          {workflow.steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.04}>
                <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-5">
                  <span className="relative z-10 grid size-11 place-items-center rounded-full bg-ink font-mono text-xs text-paper ring-4 ring-paper">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="rounded-[1.5rem] border border-sand bg-paper-raised px-6 py-5">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute md:text-base">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <Button href={cta.href}>{workflow.link}</Button>
        </div>
      </Container>
    </section>
  );
}
