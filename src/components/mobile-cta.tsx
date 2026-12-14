import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { PHONE_TEL, QUOTE_HREF } from "@/lib/contact";

// Phone-only bar: appears once the hero buttons scroll away, hides at the form.
export default function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const contact = document.getElementById("contact");
      const pastHero = window.scrollY > window.innerHeight * 0.8;
      const atContact =
        !!contact && contact.getBoundingClientRect().top < window.innerHeight;
      setShow(pastHero && !atContact);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 backdrop-blur-md md:hidden"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
        >
          <div className="flex gap-3">
            <a href={QUOTE_HREF} className="btn-solid flex-1">
              Get a free quote
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="btn-line px-4"
              aria-label="Call Morning Swell"
            >
              <Phone className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
