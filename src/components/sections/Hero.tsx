"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/animations/Magnetic";
import { WorkflowVisual } from "@/components/architecture/WorkflowVisual";
import { heroStackLine, site } from "@/data/site";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-24">
      <div className="container-site grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
        {/* Copy */}
        <div>
          <motion.p
            {...fade(0)}
            className="mb-6 inline-flex max-w-full items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted backdrop-blur-sm sm:text-[11px] sm:tracking-[0.16em]"
          >
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            <span>
              <span className="sm:hidden">AI &amp; Automation Engineer</span>
              <span className="hidden sm:inline">AI &amp; Automation Engineer · AI Integration</span>
            </span>
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="max-w-xl text-balance text-[2.6rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl xl:text-[4.2rem]"
          >
            I engineer AI systems that turn complex workflows into{" "}
            <span className="text-gradient-accent">intelligent automation.</span>
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mt-7 max-w-[560px] text-pretty text-[15px] leading-[1.75] text-muted md:text-[17px]"
          >
            I design and build AI agents, LLM applications, and automation
            pipelines that plug directly into the tools and processes your
            business already uses — eliminating repetitive work and connecting
            fragmented operations.
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Button href="/projects" size="lg" ariaLabel="View my work — projects">
                View My Work
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button href="/#contact" variant="ghost" size="lg" ariaLabel="Contact me to work together">
                Let’s Work Together
                <ArrowUpRight className="size-4" aria-hidden />
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div
            {...fade(0.45)}
            className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="font-mono text-[11px] tracking-[0.06em] text-faint">{heroStackLine}</p>
            <p className="flex items-center gap-2 font-mono text-[11px] text-faint">
              <span className="inline-block size-1.5 rounded-full bg-emerald-400/80" aria-hidden />
              {site.availability}
            </p>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          {...(reduce ? {} : {
            initial: { opacity: 0, scale: 0.96 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.9, delay: 0.25, ease: EASE },
          })}
          className="mx-auto w-full max-w-[540px]"
        >
          <WorkflowVisual />
        </motion.div>
      </div>
    </section>
  );
}
