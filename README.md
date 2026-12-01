# AI Engineer Portfolio

A production-quality personal portfolio for an **AI Engineer / Automation specialist**, built to attract founders, agencies, and technical decision-makers.

**Stack:** Next.js (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide Icons

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (Turbopack)
npm run lint     # ESLint
```

## Environment variables

The contact API uses one server-only variable. Copy `.env.example` to `.env.local`
and set the Formspree endpoint supplied by your Formspree form. Do not add
provider API keys or real environment files to this repository.

## Production deployment

Set `site.url` in `src/data/site.ts` to the deployed origin before publishing;
the value is used by metadata, Open Graph, sitemap, and robots. Verify the
configured domain and social links after deployment, then run:

```bash
npm run lint
npm run build
npm run start
```

The current app is statically generated and can be deployed to Vercel or any
Node.js host that supports Next.js 16. A hosted contact endpoint still needs to
be added if the form should work without the visitor's email client.

## Where to edit content

Everything is data-driven. You should almost never need to touch components to add content:

| What | File |
|---|---|
| Name, email, socials, tagline, deployment URL | `src/data/site.ts` |
| Projects & full case studies | `src/data/projects.ts` |
| Services | `src/data/services.ts` |
| "What I Build" capability cards | `src/data/capabilities.ts` |
| Process steps | `src/data/process.ts` |
| Experience timeline entries | `src/data/experience.ts` |
| Tech stack categories | `src/data/technologies.ts` |
| Problem→System→Outcome rows | `src/data/experience.ts` (`leverageCases`) |

### Adding a new project

Append an object to the array in `src/data/projects.ts`. Only these fields are required:

```ts
title, slug, shortDescription, category, status, technologies
```

Everything else (`problem`, `solution`, `architecture`, `workflow`, `aiComponents`, `automationComponents`, `challenges`, `outcomes`, `lessons`, `githubUrl`, `liveUrl`, `workflowFile`, `featured`) is optional and renders only when present. The case-study page, project grid, sitemap entry, and prev/next pager all update automatically. Architecture trees render as diagrams via the recursive `architecture` field.

### Public workflow exports

The five n8n examples in `public/workflows/` are served from `/workflows/` and
linked from their project case studies. They are sanitized samples: configure
your own n8n credentials, webhook IDs, provider keys, account IDs, and
spreadsheet or Drive IDs before importing and activating a workflow. Never
publish live credentials or client-specific identifiers in these exports.

## Before launch checklist

- [ ] Replace name/email/socials in `src/data/site.ts`
- [ ] Set the real production URL as `site.url`
- [ ] Replace placeholder projects with real ones
- [ ] Add real experience entries
- [ ] Swap the monogram avatar in `About` for a portrait photo if desired
- [ ] Wire the contact form to a backend (currently opens a pre-filled mailto) — e.g., a Next.js Route Handler or Formspree

## Design system

- **Colors / fonts / keyframes:** defined as Tailwind v4 tokens in `src/app/globals.css`
- **Accent:** cyan `#22d3ee` (+ violet detail), used sparingly for CTAs, hovers, and highlights
- **Motion:** respects `prefers-reduced-motion` everywhere; the canvas background renders statically and SMIL diagram layers are removed under reduced motion
- **Background:** lightweight canvas network + fine grid + film grain (`AnimatedBackground`, always behind content)

## Structure

```
src/
├── app/
│   ├── layout.tsx          # shell: SEO, JSON-LD, nav, footer, background
│   ├── page.tsx            # home (all sections composed)
│   ├── projects/page.tsx   # work index
│   ├── projects/[slug]/    # case studies (SSG)
│   ├── sitemap.ts robots.ts opengraph-image.tsx not-found.tsx icon.svg
├── components/
│   ├── animations/         # Reveal, Magnetic, AnimatedBackground, CursorGlow
│   ├── architecture/       # WorkflowVisual (hero), ArchitectureTree (diagrams)
│   ├── forms/              # ContactForm
│   ├── layout/             # Navbar, Footer
│   ├── projects/           # ProjectCard, ProjectVisual
│   ├── sections/           # Hero … Contact
│   └── ui/                 # Button, Chip, SectionHeading
├── data/                   # ← edit content here
├── lib/utils.ts            # cn() class merger
└── types/index.ts          # shared models
```

## Honesty policy

No fabricated clients, metrics, testimonials, or experience anywhere in this codebase.
Placeholder slots are visually explicit and designed to be replaced with real content.
