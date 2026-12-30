import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/features/hero/HeroSection";
import { AboutSection } from "@/features/about/AboutSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { PlaygroundSection } from "@/features/playground/PlaygroundSection";
import { SkillsSection } from "@/features/skills/SkillsSection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { ContactSection } from "@/features/contact/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <PlaygroundSection />
        <SkillsSection />
        <ExperienceSection />
      </main>
      <ContactSection />
    </>
  );
}
