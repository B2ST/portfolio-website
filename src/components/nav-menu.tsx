import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND_SHORT, QUOTE_HREF } from "@/lib/contact";

const LINKS = [
  { id: "websites", label: "Websites" },
  { id: "pricing", label: "Pricing" },
  { id: "about", label: "About" },
  { id: "faq", label: "Questions" },
  { id: "contact", label: "Contact" },
];

export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", ...LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-background/75 backdrop-blur-xl backdrop-saturate-150 transition-shadow duration-200 ${
        scrolled ? "shadow-[0_1px_0_hsl(var(--border))]" : ""
      }`}
    >
      <nav className="wrap flex h-14 items-center justify-between">
        <a href="#home" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <circle cx="16" cy="8" r="4" fill="hsl(var(--accent))" />
            <path d="M1 16c3-2 6 2 9 0s6-2 8 0 4 1 5 0" fill="none" stroke="hsl(var(--primary))" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M1 21c3-2 6 2 9 0s6-2 8 0 4 1 5 0" fill="none" stroke="hsl(var(--foreground))" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          {BRAND_SHORT}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="relative px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {active === l.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              <span className={active === l.id ? "text-foreground" : ""}>
                {l.label}
              </span>
            </a>
          ))}
          <a href={QUOTE_HREF} className="btn-solid ml-3 px-4 py-1.5 text-sm">
            Get a quote
          </a>
        </div>

        <button
          className="-mr-2 p-2 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="overflow-hidden border-b bg-background md:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          >
            <div className="wrap flex flex-col pb-6 pt-2">
              {LINKS.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="border-b py-4 text-xl"
                >
                  {l.label}
                </a>
              ))}
              <a href={QUOTE_HREF} className="btn-solid mt-6">
                Get a quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
