"use client";

import { FormEvent, useState } from "react";

const fullCopy =
  "A 60-second video update every few weeks on what I'm building and learning in agentic UX and agent evals. It's made with an AI version of me, and I write every word. No spam. Unsubscribe anytime.";

export function VideoLetterSignup({ variant = "full" }: { variant?: "full" | "compact" }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const compact = variant === "compact";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    try {
      const response = await fetch("/api/videoletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const result = (await response.json()) as { message?: string };
      setMessage(result.message || "Preview only: sign-up isn't live yet.");
    } catch {
      setMessage("Preview only: sign-up isn't live yet.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "mt-6 max-w-xl" : "mt-12"}>
      {compact ? (
        <p className="font-mission text-xs text-space-signal">Get the VideoLetter</p>
      ) : (
        <>
          <h2 className="text-2xl font-semibold text-white">Get the VideoLetter</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">{fullCopy}</p>
        </>
      )}
      <label className={compact ? "mt-3 block text-sm text-slate-300" : "mt-6 block text-sm text-slate-300"} htmlFor={compact ? "videoletter-email-footer" : "videoletter-email"}>
        Email
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id={compact ? "videoletter-email-footer" : "videoletter-email"}
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-md border border-space-line/40 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-space-signal"
          placeholder="you@example.com"
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex shrink-0 items-center justify-center rounded-md bg-space-signal px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Subscribe to the VideoLetter"}
        </button>
      </div>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={compact ? "videoletter-company-footer" : "videoletter-company"}>Company</label>
        <input
          id={compact ? "videoletter-company-footer" : "videoletter-company"}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>
      {message ? <p className="mt-3 text-sm text-slate-300" role="status">{message}</p> : null}
    </form>
  );
}
