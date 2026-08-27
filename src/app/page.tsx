import { Hero } from "@/components/sections/Hero";
import { CredibilityBar } from "@/components/sections/CredibilityBar";
import { WhatIBuild } from "@/components/sections/WhatIBuild";
import { HowIThink } from "@/components/sections/HowIThink";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Leverage } from "@/components/sections/Leverage";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Experience } from "@/components/sections/Experience";
import { TechStack } from "@/components/sections/TechStack";
import { Proof } from "@/components/sections/Proof";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityBar />
      <WhatIBuild />
      <HowIThink />
      <FeaturedProjects />
      <Leverage />
      <Services />
      <Process />
      <Experience />
      <TechStack />
      <Proof />
      <About />
      <Contact />
    </>
  );
}
