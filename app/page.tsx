import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SiteNav } from "@/components/sections/site-nav";
import { SkillsSection } from "@/components/sections/skills-section";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <SiteNav />
      <main className="relative overflow-x-clip pb-16">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </SmoothScrollProvider>
  );
}
