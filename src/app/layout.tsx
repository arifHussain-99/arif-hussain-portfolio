import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";
import { CursorGlow } from "@/components/animations/CursorGlow";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description:
    "AI & Automation Engineer building and integrating intelligent systems — AI agents, RAG pipelines, LLM applications, and AI-powered workflow automation connected to the tools your business already uses.",
  keywords: [
    "AI engineer",
    "AI automation",
    "AI integration",
    "AI agents",
    "RAG systems",
    "LLM applications",
    "intelligent workflows",
    "AI-powered systems",
    "workflow automation",
    "LangGraph",
    "n8n",
    "Make.com",
    "Zapier",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description:
      "I design and engineer AI-powered systems that integrate with your tools, workflows, and business processes — agents, RAG, and intelligent automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description:
      "Intelligent systems for real-world workflows: AI agents, RAG pipelines, and automation engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  description: site.positioning,
  knowsAbout: [
    "Artificial Intelligence",
    "AI Agents",
    "Retrieval-Augmented Generation",
    "Workflow Automation",
    "Large Language Models",
    "Python",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla, Temp Mail)
          inject attributes onto <body> before React hydrates — not a real mismatch. */}
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-fg"
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#03181d]"
        >
          Skip to content
        </a>
        <AnimatedBackground />
        <CursorGlow />
        <div className="noise-overlay" aria-hidden />
        <Navbar />
        <main id="main" className="relative z-10 flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
