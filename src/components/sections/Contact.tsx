import { Mail, ArrowUpRight } from "lucide-react";
import {
  GithubIcon as Github,
  LinkedinIcon as Linkedin,
  WhatsappIcon as Whatsapp,
} from "@/components/ui/BrandIcons";
import { site, socials } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/animations/Reveal";

const socialIcons: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  WhatsApp: Whatsapp,
};

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24 md:py-32">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(34,211,238,0.07) 0%, transparent 70%)",
        }}
      />
      <div className="container-site relative">
        <SectionHeading
          eyebrow="11 · Contact"
          title={
            <>
              Have a workflow
              <span className="block text-gradient-accent">worth automating?</span>
            </>
          }
          description="Tell me what you're trying to automate. I'll help you think through whether AI, automation, or a combination of both is the right solution — and give you an honest read on feasibility."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Direct channels */}
          <Reveal>
            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center justify-between rounded-xl border border-line bg-surface/70 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-elevated"
              >
                <span className="flex items-center gap-4">
                  <span className="grid size-10 place-items-center rounded-lg border border-line bg-background text-accent">
                    <Mail className="size-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-faint">Email</span>
                    <span className="mt-0.5 block text-sm text-fg">{site.email}</span>
                  </span>
                </span>
                <ArrowUpRight className="size-4 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong" aria-hidden />
              </a>

              {socials.map((s) => {
                const Icon = socialIcons[s.label] ?? Github;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-line bg-surface/70 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-elevated"
                  >
                    <span className="flex items-center gap-4">
                      <span className="grid size-10 place-items-center rounded-lg border border-line bg-background text-accent">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-faint">{s.label}</span>
                        <span className="mt-0.5 block text-sm text-fg" dir={s.label === "WhatsApp" ? "ltr" : undefined}>
                          {s.display ?? `Connect on ${s.label}`}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong" aria-hidden />
                  </a>
                );
              })}

              <div className="mt-2 rounded-xl border border-dashed border-line-strong p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">Response time</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Typically within one business day. Serious inquiries get a
                  thoughtful reply — including when the honest answer is “you
                  don’t need AI for this.”
                </p>
                <p className="mt-3 flex items-center gap-2 font-mono text-xs text-faint">
                  <span className="inline-block size-1.5 rounded-full bg-emerald-400/80" aria-hidden />
                  {site.availability}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15}>
            <div className="rounded-xl border border-line bg-surface/70 p-6 shadow-card md:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
