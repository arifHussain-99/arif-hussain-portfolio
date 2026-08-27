import { techCategories } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export function TechStack() {
  return (
    <section id="stack" className="relative border-y border-line bg-surface/30 py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="08 · Technical Stack"
          title="The ecosystem I build with."
          description="Chosen for reliability in production systems — not collected for a logo wall. Technology supports the story; it is never the story."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {techCategories.map((cat, i) => (
            <Reveal
              key={cat.category}
              delay={i * 0.05}
              className="rounded-xl border border-line bg-background/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30"
            >
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-accent">
                {cat.category}
              </h3>
              <ul className="mt-4 space-y-2.5" role="list">
                {cat.items.map((item) => (
                  <li key={item} className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
                    <span className="size-1 rounded-full bg-faint transition-colors group-hover:bg-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
