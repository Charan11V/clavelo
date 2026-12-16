import { cn } from "@/lib/cn";

type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
  linked?: boolean;
};

export function Logo({ tone = "dark", className, linked = false }: LogoProps) {
  const mark = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true">
        <rect
          width="32"
          height="32"
          rx="9"
          fill="#08090d"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
        />
        <path
          d="M7.5 16H15"
          stroke="#9eb6ff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M14.5 11.25 21.25 16 14.5 20.75"
          stroke="#f4f2eb"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="24.25" cy="16" r="1.65" fill="#1aa894" />
      </svg>
      <span
        className={cn(
          "font-display text-[1.2rem] font-semibold tracking-[-0.045em]",
          tone === "light" ? "text-paper" : "text-ink",
        )}
      >
        Clavelo
      </span>
    </span>
  );

  if (!linked) return mark;

  return (
    <a
      href="#top"
      className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
      aria-label="Clavelo home"
    >
      {mark}
    </a>
  );
}
