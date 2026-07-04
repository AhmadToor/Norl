"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { contactSchema } from "@/lib/contact-schema";
import { useContact } from "@/lib/use-contact";

type ContactFormProps = {
  siteKey: string;
};

export default function ContactForm({ siteKey }: ContactFormProps) {
  const { values, errors, status, message, isValid, setField, submit } = useContact();
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const [turnstileLoaded, setTurnstileLoaded] = useState(false);
  const [turnstileError, setTurnstileError] = useState<string | null>(null);

  const isSubmitting = status === "submitting";
  const validationResult = useMemo(() => contactSchema.safeParse(values), [values]);
  const liveFieldIssues = useMemo(() => {
    if (validationResult.success) {
      return [] as Array<{ field: string; message: string }>;
    }

    return Object.entries(validationResult.error.flatten().fieldErrors)
      .filter(([, issue]) => issue && issue.length > 0)
      .map(([field, issue]) => ({
        field,
        message: issue?.[0] ?? "This field needs attention.",
      }));
  }, [validationResult]);

  const progressItems = [
    { label: "Name", done: Boolean(values.name.trim()) },
    { label: "Email", done: Boolean(values.email.trim()) },
    { label: "Subject", done: Boolean(values.subject.trim()) },
    { label: "Message", done: Boolean(values.message.trim()) },
    { label: "Security", done: turnstileLoaded && Boolean(values.turnstileToken) },
  ];

  const buttonLabel = useMemo(() => {
    if (isSubmitting) return "Sending...";
    if (!turnstileLoaded) return "Loading security check...";
    if (!validationResult.success) return "Complete required fields";
    return "Send Message";
  }, [isSubmitting, turnstileLoaded, validationResult.success]);

  useEffect(() => {
    if (!siteKey || typeof window === "undefined") {
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      "script[src='https://challenges.cloudflare.com/turnstile/v0/api.js']",
    );

    const renderWidget = () => {
      const turnstile = (window as any).turnstile;
      if (!widgetRef.current || !turnstile) {
        return;
      }

      const widgetId = turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        callback: (token: string) => {
          setTurnstileError(null);
          setField("turnstileToken", token);
        },
        "error-callback": () => {
          setTurnstileError("Turnstile validation failed. Please try again.");
          setField("turnstileToken", "");
        },
        "expired-callback": () => {
          setField("turnstileToken", "");
        },
      });

      setTurnstileLoaded(Boolean(widgetId));
    };

    if (existing?.getAttribute("data-loaded") !== "true") {
      existing?.setAttribute("data-loaded", "true");
    }

    if ((window as any).turnstile) {
      renderWidget();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      renderWidget();
    };
    script.onerror = () => {
      setTurnstileError("Unable to load form verification. Please try again later.");
    };

    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, [siteKey, setField]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    await submit();
  };

  const generalStatusClass = useMemo(() => {
    if (status === "success") return "border-emerald-300 bg-emerald-50 text-emerald-800";
    if (status === "error") return "border-rose-300 bg-rose-50 text-rose-800";
    return "border-slate-200 bg-slate-50 text-slate-700";
  }, [status]);

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-[14px] font-medium text-foreground">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            placeholder="Your name"
            className="w-full rounded-[16px] border border-border bg-background px-4 py-3 text-[16px] outline-none ring-0 transition focus:border-primary"
          />
          {errors.name ? <p className="mt-2 text-sm text-rose-600">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-[14px] font-medium text-foreground">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-[16px] border border-border bg-background px-4 py-3 text-[16px] outline-none ring-0 transition focus:border-primary"
          />
          {errors.email ? <p className="mt-2 text-sm text-rose-600">{errors.email}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-[14px] font-medium text-foreground">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={(event) => setField("subject", event.target.value)}
          placeholder="How can we help?"
          className="w-full rounded-[16px] border border-border bg-background px-4 py-3 text-[16px] outline-none ring-0 transition focus:border-primary"
        />
        {errors.subject ? <p className="mt-2 text-sm text-rose-600">{errors.subject}</p> : null}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-[14px] font-medium text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={(event) => setField("message", event.target.value)}
          placeholder="Tell us more about your question or feedback..."
          className="w-full rounded-[16px] border border-border bg-background px-4 py-3 text-[16px] outline-none ring-0 transition focus:border-primary"
        />
        {errors.message ? <p className="mt-2 text-sm text-rose-600">{errors.message}</p> : null}
      </div>

      <div className="sr-only">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          value={values.website}
          onChange={(event) => setField("website", event.target.value)}
          autoComplete="off"
          tabIndex={-1}
        />
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-800">Form progress</p>
            <p className="text-xs font-medium text-slate-500">
              {turnstileLoaded ? "Security check ready" : "Loading security check..."}
            </p>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {progressItems.map((item) => (
              <div
                key={item.label}
                className={`rounded-xl border px-3 py-2 text-sm ${
                  item.done
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                <span className="mr-2">{item.done ? "✓" : "•"}</span>
                {item.label}
              </div>
            ))}
          </div>

          {liveFieldIssues.length > 0 ? (
            <ul className="mt-3 space-y-2" aria-live="polite">
              {liveFieldIssues.map((issue) => (
                <li key={issue.field} className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                  {issue.message}
                </li>
              ))}
            </ul>
          ) : validationResult.success ? (
            <p className="mt-3 text-sm text-emerald-700">
              Everything looks ready. The send button will activate once the security check is complete.
            </p>
          ) : (
            <p className="mt-3 text-sm text-slate-600">
              Fill in the missing details and complete the security check to unlock sending.
            </p>
          )}
        </div>

        <div ref={widgetRef} className="min-h-[86px]" />
        {turnstileError ? <p className="text-sm text-rose-600">{turnstileError}</p> : null}
        {errors.turnstileToken ? <p className="text-sm text-rose-600">{errors.turnstileToken}</p> : null}
      </div>

      {message ? (
        <div className={`rounded-2xl border p-4 ${generalStatusClass}`} aria-live="polite">
          <p className="text-sm leading-6">{message}</p>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting || !isValid || !turnstileLoaded}
        className="inline-flex w-full items-center justify-center rounded-[18px] border border-primary bg-primary px-5 py-3 text-[14px] font-medium text-white shadow-sm transition-colors duration-200 hover:bg-primaryHover disabled:cursor-not-allowed disabled:bg-primary/40"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
