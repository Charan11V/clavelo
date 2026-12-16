import { audience } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { Container, SectionIntro } from "@/components/Section";

export function AudienceSection() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionIntro
            index={audience.index}
            eyebrow={audience.eyebrow}
            title={audience.title}
            body={audience.body}
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audience.fits.map((fit) => (
            <li
              key={fit.title}
              className="rounded-[1.5rem] border border-sand bg-paper-raised p-6 transition duration-300 hover:-translate-y-0.5 hover:border-ink/15"
            >
              <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">
                {fit.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{fit.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
