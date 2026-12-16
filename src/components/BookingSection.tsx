"use client";

import { useEffect, useMemo, useState } from "react";
import { booking, site } from "@/content/site";
import { ArrowIcon, buttonClass } from "@/components/Button";
import { Container, SectionLabel } from "@/components/Section";
import { cn } from "@/lib/cn";

type Fields = {
  name: string;
  email: string;
  company: string;
  intent: string;
  time: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = {
  name: "",
  email: "",
  company: "",
  intent: "",
  time: "",
};

function schedulerSrc(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    url.searchParams.set("hide_gdpr_banner", "1");
    url.searchParams.set("background_color", "fbfaf6");
    url.searchParams.set("text_color", "08090d");
    url.searchParams.set("primary_color", "2a56e8");
    return url.toString();
  } catch {
    return null;
  }
}

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "Add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Use a valid email so we can reply.";
  }
  if (fields.intent.trim().length < 10) {
    errors.intent = "Add a sentence about what you want to build or test.";
  }
  return errors;
}

const fieldClass =
  "w-full rounded-2xl border border-sand bg-paper px-4 py-3 text-sm text-ink outline-none transition placeholder:text-mute/70 focus:border-cobalt focus:ring-4 focus:ring-cobalt/15";

export function BookingSection() {
  const embed = useMemo(() => schedulerSrc(site.calendlyUrl), []);
  const [showForm, setShowForm] = useState(!embed);
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    if (status !== "success") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("book")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  }, [status]);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (honeypot) {
      setStatus("success");
      return;
    }

    const name = fields.name.trim();
    const email = fields.email.trim();
    const company = fields.company.trim();
    const intent = fields.intent.trim();
    const time = fields.time.trim();
    const subject = `Free call — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company site: ${company || "Not provided"}`,
      `Preferred time: ${time || "Flexible"}`,
      "",
      intent,
    ].join("\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus("submitting");
    try {
      window.location.href = href;
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="book" className="bg-paper py-20 md:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionLabel index={booking.index}>{booking.eyebrow}</SectionLabel>
            <h2 className="mt-4 font-display text-[clamp(2.15rem,4.4vw,3.55rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance">
              {booking.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-mute text-pretty md:text-lg">
              {booking.body}
            </p>
            <ul className="mt-8 space-y-3">
              {booking.includes.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink md:text-base">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cobalt" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-mute">{booking.note}</p>
          </div>

          <div className="rounded-[1.75rem] border border-sand bg-paper-raised p-5 shadow-[0_24px_70px_-40px_rgba(8,9,13,0.45)] sm:p-7">
            {embed ? (
              <div>
                <iframe
                  title="Book a free call with Clavelo"
                  src={embed}
                  className="h-[680px] w-full rounded-2xl border border-sand bg-paper"
                  loading="lazy"
                />
                <button
                  type="button"
                  className="mt-4 text-sm font-medium text-cobalt underline-offset-4 hover:underline"
                  onClick={() => setShowForm((value) => !value)}
                >
                  {showForm ? booking.form.hideSchedulerNote : booking.form.writeInstead}
                </button>
              </div>
            ) : null}

            {showForm ? (
              status === "success" ? (
                <div id="booking-confirmation" className={cn(embed && "mt-6 border-t border-sand pt-6")}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cobalt">
                    {booking.success.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em]">
                    Thanks, {fields.name.trim()}.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute md:text-base">
                    {booking.success.endpoint}{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-medium text-cobalt underline-offset-4 hover:underline"
                    >
                      {site.email}
                    </a>
                  </p>
                </div>
              ) : (
                <form
                  className={cn("space-y-4", embed && "mt-6 border-t border-sand pt-6")}
                  onSubmit={onSubmit}
                  noValidate
                >
                  <div className="sr-only" aria-hidden="true">
                    <label>
                      Website
                      <input
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(event) => setHoneypot(event.target.value)}
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="name"
                      label={booking.form.name}
                      value={fields.name}
                      error={errors.name}
                      autoComplete="name"
                      onChange={(value) => update("name", value)}
                    />
                    <Field
                      id="email"
                      label={booking.form.email}
                      type="email"
                      value={fields.email}
                      error={errors.email}
                      autoComplete="email"
                      onChange={(value) => update("email", value)}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="company"
                      label={booking.form.company}
                      value={fields.company}
                      optional
                      placeholder={booking.form.companyPlaceholder}
                      autoComplete="url"
                      onChange={(value) => update("company", value)}
                    />
                    <Field
                      id="time"
                      label={booking.form.time}
                      value={fields.time}
                      optional
                      placeholder={booking.form.timePlaceholder}
                      onChange={(value) => update("time", value)}
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="intent">{booking.form.intent}</FieldLabel>
                    <textarea
                      id="intent"
                      name="intent"
                      required
                      rows={4}
                      maxLength={1000}
                      value={fields.intent}
                      placeholder={booking.form.intentPlaceholder}
                      aria-invalid={Boolean(errors.intent)}
                      aria-describedby={errors.intent ? "intent-error" : undefined}
                      onChange={(event) => update("intent", event.target.value)}
                      className={cn(fieldClass, "resize-y", errors.intent && "border-[#9f2d2d]")}
                    />
                    {errors.intent ? (
                      <p id="intent-error" className="mt-1.5 text-xs text-[#9f2d2d]">
                        {errors.intent}
                      </p>
                    ) : null}
                  </div>

                  {status === "error" ? (
                    <p role="alert" className="text-sm text-[#9f2d2d]">
                      {booking.success.failure}{" "}
                      <a className="underline" href={`mailto:${site.email}`}>
                        {site.email}
                      </a>
                    </p>
                  ) : null}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className={cn(buttonClass(), "disabled:cursor-wait disabled:opacity-70")}
                      disabled={status === "submitting"}
                    >
                      {status === "submitting" ? "Sending" : booking.form.submit}
                      <ArrowIcon />
                    </button>
                    <p className="text-xs leading-relaxed text-mute">{booking.form.privacy}</p>
                  </div>
                  <noscript>
                    <p className="text-sm text-mute">
                      Email {site.email} to book a call.
                    </p>
                  </noscript>
                </form>
              )
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

function FieldLabel({
  htmlFor,
  children,
  optional = false,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium text-ink"
    >
      <span>{children}</span>
      {optional ? (
        <span className="text-xs font-normal text-mute">{booking.form.optional}</span>
      ) : null}
    </label>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  optional = false,
  type = "text",
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  optional?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} optional={optional}>
        {label}
      </FieldLabel>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={!optional}
        maxLength={160}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(fieldClass, error && "border-[#9f2d2d]")}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[#9f2d2d]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
