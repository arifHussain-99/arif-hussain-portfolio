"use client";

import { useState, type FormEvent } from "react";
import { Send, Copy, Check } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";

const inputClasses =
  "w-full rounded-lg border border-line bg-background/80 px-4 py-3 text-sm text-fg placeholder:text-faint transition-colors focus:border-accent/50 focus:outline-none";

export function ContactForm() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — email remains visible as text */
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Contact submission failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      {/* honeypot — bots only */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Name</span>
          <input required name="name" autoComplete="name" placeholder="Your name" className={inputClasses} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Email</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClasses}
            suppressHydrationWarning
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          What are you trying to automate?
        </span>
        <select name="type" defaultValue="" className={`${inputClasses} appearance-none`}>
          <option value="" disabled>
            Select a focus area…
          </option>
          <option>AI agent / agentic workflow</option>
          <option>Workflow automation (n8n / Make)</option>
          <option>RAG / knowledge system</option>
          <option>AI backend / API development</option>
          <option>Not sure yet — need guidance</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Message</span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Describe the process you want to automate: what happens today, which tools are involved, and what 'better' looks like."
          className={`${inputClasses} resize-y`}
        />
      </label>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-4">
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          <Send className="size-4" aria-hidden />
          {status === "submitting" ? "Sending…" : "Start a Conversation"}
        </Button>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent-strong"
        >
          {copied ? <Check className="size-3.5 text-emerald-400" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
          {copied ? "copied!" : site.email}
        </button>
      </div>

      <p className="text-xs leading-relaxed text-faint" aria-live="polite">
        {status === "success"
          ? "Thanks — your message has been sent. I’ll be in touch soon."
          : status === "error"
            ? `Something went wrong. Please try again or email ${site.email}.`
            : "Your message is sent securely without opening an email client."}
      </p>
    </form>
  );
}
