import Link from "next/link";
import { Mail } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/ui/BrandIcons";
import { navLinks, site, socials } from "@/data/site";

const socialIcons: Record<string, typeof GithubIcon> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  WhatsApp: WhatsappIcon,
};

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="container-site flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        {/* Brand */}
        <div className="max-w-sm">
          <Link href="/" className="group inline-flex items-baseline font-mono text-sm text-fg/90 transition-colors hover:text-fg">
            {site.name}
            <span
              className="ml-1 inline-block size-1 self-center rounded-full bg-accent shadow-[0_0_8px_rgba(34,211,238,0.9)] transition-transform duration-300 group-hover:scale-150"
              aria-hidden
            />
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-muted">{site.tagline}</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-flex items-center gap-2 font-mono text-[13px] text-muted transition-colors hover:text-accent-strong"
          >
            <Mail className="size-3.5" aria-hidden />
            {site.email}
          </a>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-2.5 sm:grid-cols-1">
          {navLinks.map((link) =>
            link.href.startsWith("/#") ? (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Socials */}
        <ul className="flex gap-3">
          {socials.map((s) => {
            const Icon = socialIcons[s.label] ?? GithubIcon;
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-lg border border-line text-muted transition-all hover:border-accent/40 hover:text-accent-strong"
                >
                  <Icon className="size-4.5" aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 font-mono text-xs text-faint sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-emerald-400/80" aria-hidden />
            Designed &amp; engineered with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
