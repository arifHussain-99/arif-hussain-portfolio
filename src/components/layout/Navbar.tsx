"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

/** PCB-style 45° trace across the monogram: input (bottom-left) → output (top-right). */
const BRAND_SIGNAL_PATH = "M4.5 31.5 H10 L15.5 26 H26 L31.5 21 V4.5";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [firstName, ...restName] = site.name.split(" ");
  const lastName = restName.join(" ");

  // Compact on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  // Escape closes the menu
  useEffect(() => {
    if (!open) return;
    document.getElementById("mobile-menu")?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Scroll-spy for section links on the home page
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = navLinks
      .filter((l) => l.href.startsWith("/#"))
      .map((l) => l.href.slice(2));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (href: string) =>
    href.startsWith("/#")
      ? pathname === "/" && activeId === href.slice(2)
      : pathname.startsWith(href);

  const desktopLinkClass = (href: string) =>
    cn(
      "group relative block rounded-md px-3 py-2 text-sm transition-colors duration-200",
      isActive(href) ? "text-fg" : "text-muted hover:text-fg"
    );

  const underline = (href: string) => (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-3 bottom-0 h-px origin-left bg-accent transition-transform duration-300",
        isActive(href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
      )}
    />
  );

  const ctaClass =
    "group inline-flex h-10 items-center gap-2 rounded-[10px] bg-accent px-5 text-[13px] font-semibold tracking-tight text-[#03181d] shadow-[0_0_24px_-8px_rgba(34,211,238,0.6),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-300 hover:bg-accent-strong hover:shadow-[0_0_32px_-6px_rgba(34,211,238,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] active:scale-[0.97]";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-background/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className={cn(
          "container-site grid grid-cols-[1fr_auto] items-center transition-all duration-300 lg:grid-cols-[1fr_auto_1fr]",
          scrolled ? "h-14" : "h-20"
        )}
      >
        {/* Brand lockup */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={closeMenu}
          aria-label={`${site.name} — home`}
        >
          <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-accent/40 bg-gradient-to-b from-accent/[0.14] to-accent/[0.02] transition-all duration-300 group-hover:border-accent/60 group-hover:shadow-[0_0_20px_-4px_rgba(34,211,238,0.55)]">
            <span className="pl-[0.16em] font-mono text-[10px] font-bold tracking-[0.16em] text-accent">
              {site.initials}
            </span>
            <span
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-80"
              aria-hidden
            />
            {/* AI signal field — input → intelligence → automated flow */}
            <svg
              aria-hidden
              viewBox="0 0 36 36"
              fill="none"
              className="anim-block pointer-events-none absolute inset-0 size-full"
            >
              {/* faint circuit trace, breathing very slowly */}
              <path
                d={BRAND_SIGNAL_PATH}
                stroke="#67e8f9"
                strokeWidth="0.75"
                strokeLinecap="round"
                strokeOpacity="0.14"
              >
                <animate
                  attributeName="stroke-opacity"
                  values="0.10;0.22;0.10"
                  dur="9s"
                  repeatCount="indefinite"
                />
              </path>
              {/* terminal nodes */}
              <circle cx="4.5" cy="31.5" r="1" fill="rgba(103,232,249,0.30)" />
              <circle cx="31.5" cy="4.5" r="1" fill="rgba(103,232,249,0.30)" />
              {/* primary data packet — slow idle drift */}
              <g className="opacity-80 max-sm:opacity-50">
                <g>
                  <circle r="2.6" fill="rgba(34,211,238,0.22)" />
                  <circle r="1.2" fill="#22d3ee" />
                  <animateMotion dur="6s" repeatCount="indefinite" path={BRAND_SIGNAL_PATH} />
                </g>
              </g>
              {/* return packet — fades in on hover */}
              <g className="opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-70">
                <circle r="1.2" fill="#67e8f9" />
                <animateMotion
                  dur="4.5s"
                  begin="-2s"
                  repeatCount="indefinite"
                  path={BRAND_SIGNAL_PATH}
                  keyPoints="1;0"
                  keyTimes="0;1"
                  calcMode="linear"
                />
              </g>
            </svg>
          </span>
          <span className="inline-flex items-baseline font-mono text-[13px] tracking-tight">
            <span className="font-semibold text-fg">{firstName}</span>
            <span className="font-medium text-fg/55">&nbsp;{lastName}</span>
            <span
              className="ml-1 inline-block size-1 rounded-full bg-accent shadow-[0_0_8px_rgba(34,211,238,0.9)] transition-transform duration-300 group-hover:scale-150"
              aria-hidden
            />
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className={desktopLinkClass(link.href)}>
                {link.label}
                {underline(link.href)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden justify-end lg:flex">
          <Link href="/#contact" className={ctaClass}>
            Let’s Talk
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          ref={menuButtonRef}
          className="justify-self-end rounded-[10px] transition-colors lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="grid size-10 place-items-center rounded-[10px] border border-line bg-white/[0.03] text-fg transition-colors hover:border-accent/40">
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden border-b border-line bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-site flex flex-col gap-1 pb-6 pt-3">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className={cn(
                      "flex items-center justify-between rounded-[10px] px-3.5 py-3 text-[15px] transition-colors duration-200",
                      isActive(link.href)
                        ? "bg-accent/[0.07] text-accent-strong"
                        : "text-muted hover:bg-white/[0.04] hover:text-fg"
                    )}
                  >
                    {link.label}
                    <ArrowUpRight
                      className={cn(
                        "size-3.5 transition-opacity",
                        isActive(link.href) ? "opacity-70" : "opacity-0"
                      )}
                      aria-hidden
                    />
                  </Link>
                </motion.li>
              ))}
              <li className="mt-3">
                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="flex h-12 items-center justify-center gap-2 rounded-[10px] bg-accent font-medium text-[#03181d] transition-transform duration-200 active:scale-[0.98]"
                >
                  Let’s Talk
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
