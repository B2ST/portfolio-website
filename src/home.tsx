import NavMenu from "./components/nav-menu";
import HeroSection from "./components/hero-section";
import ServicesSection from "./components/services-section";
import ExperienceSection from "./components/experience-section";
import SkillsSection from "./components/skills-section";
import ContactSection from "./components/contact-section";
import FaqSection from "./components/faq-section";
import MobileCta from "./components/mobile-cta";

export default function Home() {
  return (
    <>
      <NavMenu />
      <main>
        <HeroSection />
        <ServicesSection />
        <FaqSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <MobileCta />
    </>
  );
}
