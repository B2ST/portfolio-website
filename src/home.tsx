import NavMenu from "./components/nav-menu";
import Hero from "./components/v2/hero";
import Highlights from "./components/v2/highlights";
import Pricing from "./components/v2/pricing";
import About from "./components/v2/about";
import FaqSection from "./components/faq-section";
import ContactSection from "./components/contact-section";
import MobileCta from "./components/mobile-cta";

export default function Home() {
  return (
    <>
      <NavMenu />
      <main>
        <Hero />
        <Highlights />
        <Pricing />
        <About />
        <FaqSection />
        <ContactSection />
      </main>
      <MobileCta />
    </>
  );
}
