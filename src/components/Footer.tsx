import { footer, nav, site } from "@/content/site";
import { Logo } from "@/components/Logo";

function SocialIcon({ label }: { label: string }) {
  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="currentColor">
        <path d="M4.7 3.4A2.2 2.2 0 1 0 4.7 7.8 2.2 2.2 0 0 0 4.7 3.4ZM3 9h3.4v12H3V9Zm6.2 0H12.5v1.6h.1c.4-.8 1.5-1.8 3.2-1.8 3.4 0 4 2.2 4 5.1V21H16.4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H9.2V9Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="currentColor">
      <path d="M14.7 10.3 22.4 2h-1.8l-6.7 7.2L8.4 2H2.2l8.1 11.2L2.2 22h1.8l7.1-7.6L15.6 22h6.2l-7.1-11.7Zm-2.5 2.7-.8-1.1L4.7 3.3h2.8l5.3 7.1.8 1.1 6.9 9.2h-2.8l-5.5-7.7Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_0.8fr]">
          <div>
            <Logo tone="light" linked />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute-light">
              {footer.statement}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-cobalt-bright">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute-light">
              Explore
            </p>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-paper/85 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#book" className="text-sm text-paper/85 transition-colors hover:text-paper">
                  Book a Call
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute-light">
              Contact
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 block text-sm text-paper underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            <ul className="mt-4 flex gap-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="grid size-9 place-items-center rounded-full border border-white/15 text-paper transition hover:bg-white/10"
                    >
                      <SocialIcon label={social.label} />
                    </a>
                  ) : (
                    <span
                      aria-label={`${social.label}, coming soon`}
                      className="grid size-9 place-items-center rounded-full border border-white/10 text-mute-light"
                    >
                      <SocialIcon label={social.label} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-mute-light sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Clavelo. All rights reserved.</p>
          <p>Speed, clarity, and proof before you scale.</p>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none select-none px-5 font-display text-[20vw] font-semibold leading-[0.8] tracking-[-0.07em] text-white/[0.035] sm:px-8"
      >
        Clavelo
      </p>
    </footer>
  );
}
