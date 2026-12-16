import { cn } from "@/lib/cn";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export function SectionLabel({
  index,
  children,
  tone = "light",
}: {
  index?: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] font-medium uppercase tracking-[0.22em]",
        tone === "dark" ? "text-mute-light" : "text-mute",
      )}
    >
      {index ? (
        <span className={tone === "dark" ? "text-cobalt-bright" : "text-cobalt"}>
          {index}
        </span>
      ) : null}
      {index ? <span className="mx-2 opacity-40">/</span> : null}
      {children}
    </p>
  );
}

export function SectionIntro({
  index,
  eyebrow,
  title,
  body,
  tone = "light",
  className,
}: {
  index: string;
  eyebrow: string;
  title: string;
  body?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <SectionLabel index={index} tone={tone}>
        {eyebrow}
      </SectionLabel>
      <h2
        className={cn(
          "mt-4 font-display text-[clamp(2.15rem,4.4vw,3.55rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance",
          tone === "dark" ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-pretty md:text-lg",
            tone === "dark" ? "text-mute-light" : "text-mute",
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
