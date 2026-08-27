import { credibilityKeywords } from "@/data/site";

/**
 * Compact credibility marquee directly under the hero.
 * Duplicated track loops seamlessly; pauses on hover; static when reduced motion.
 */
export function CredibilityBar() {
  const items = [...credibilityKeywords, ...credibilityKeywords];
  return (
    <section aria-label="Areas of expertise" className="border-y border-line bg-surface/40">
      <div className="group relative overflow-hidden py-5" style={{ maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)" }}>
        <ul className="flex w-max animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {items.map((k, i) => (
            <li key={`${k}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-muted">{k}</span>
              <span className="size-1 rounded-full bg-accent/50" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
