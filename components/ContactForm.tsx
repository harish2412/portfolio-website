"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/site";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

const fieldClass =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg placeholder:text-muted/70 transition-colors hover:border-fg/25 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus({ state: "error", message: `The form is not set up right now. Please email ${profile.email}.` });
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: accessKey,
          subject: `Portfolio message from ${data.name}`,
          from_name: "Portfolio site",
        }),
      });
      const result = await res.json();
      if (result.success) {
        form.reset();
        setStatus({ state: "sent", message: "Thanks for the message. I will reply by email." });
      } else {
        setStatus({ state: "error", message: result.message || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ state: "error", message: `The message did not send. Please try again or email ${profile.email}.` });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium">
        Message
        <textarea name="message" required rows={5} maxLength={2000} className={`${fieldClass} resize-y`} />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="rounded-full bg-fg px-6 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60"
        >
          {status.state === "sending" ? "Sending" : "Send message"}
        </button>
        <p
          role="status"
          className={`text-sm ${status.state === "error" ? "text-red-700 dark:text-red-400" : "text-muted"}`}
        >
          {status.message}
        </p>
      </div>
    </form>
  );
}
