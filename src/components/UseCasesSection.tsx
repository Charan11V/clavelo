import { cta, useCases } from "@/content/site";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { Container, SectionIntro } from "@/components/Section";

export function UseCasesSection() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionIntro
            index={useCases.index}
            eyebrow={useCases.eyebrow}
            title={useCases.title}
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {useCases.items.map((item, index) => (
            <li
              key={item.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-sand bg-paper-raised p-7 transition duration-300 hover:-translate-y-1 hover:border-cobalt/30"
            >
              <span
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-cobalt to-tide transition duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-cobalt/25" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-mute md:text-base">
                {item.body}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Button href={cta.href} variant="secondary">
            {cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
