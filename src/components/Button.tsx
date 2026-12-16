import Link from "next/link";
import { cn } from "@/lib/cn";

const primary =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-5 py-3 text-sm font-medium tracking-tight text-white shadow-[0_12px_30px_-14px_rgba(42,86,232,0.95)] transition duration-300 hover:-translate-y-0.5 hover:bg-cobalt-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

const secondaryLight =
  "group inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-paper-raised px-5 py-3 text-sm font-medium tracking-tight text-ink transition duration-300 hover:-translate-y-0.5 hover:border-ink/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

const secondaryDark =
  "group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium tracking-tight text-paper backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function buttonClass(
  variant: "primary" | "secondary" = "primary",
  onDark = false,
) {
  if (variant === "primary") return primary;
  return onDark ? secondaryDark : secondaryLight;
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn(
        "size-3.5 transition-transform duration-300 group-hover:translate-x-0.5",
        className,
      )}
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onDark?: boolean;
  className?: string;
  onClick?: () => void;
};

export function Button({
  href,
  children,
  variant = "primary",
  onDark = false,
  className,
  onClick,
}: ButtonProps) {
  const classNames = cn(
    buttonClass(variant, onDark),
    "disabled:cursor-wait disabled:opacity-70",
    className,
  );

  if (href.startsWith("#") || href.startsWith("/#")) {
    return (
      <a href={href.startsWith("/#") ? href.slice(1) : href} onClick={onClick} className={classNames}>
        {children}
        <ArrowIcon />
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classNames}>
      {children}
      <ArrowIcon />
    </Link>
  );
}
