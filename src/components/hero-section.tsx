import { motion, type Variants } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { QUOTE_HREF } from "@/lib/contact";

const EASE = [0.2, 0, 0, 1] as const;

const text: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay: 0.1 + i * 0.08 },
  }),
};

// The mock site assembles piece by piece, like a build coming together.
const piece: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE, delay: 0.55 + i * 0.16 },
  }),
};

function SiteMock() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] lg:mx-0">
      <motion.div
        className="overflow-hidden rounded-xl border border-foreground/10 bg-white shadow-[0_30px_60px_-30px_hsl(209_51%_16%/0.35)]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
        aria-hidden="true"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-foreground/10 bg-muted px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          </div>
          <div className="flex-1 truncate rounded bg-white px-3 py-1 text-xs text-muted-foreground">
            saltandcrumb.com.au
          </div>
        </div>

        {/* Mock café site */}
        <div className="space-y-4 p-5 pb-16">
          <motion.div
            className="flex items-center justify-between"
            variants={piece}
            initial="hidden"
            animate="show"
            custom={0}
          >
            <span className="text-sm font-semibold">Salt &amp; Crumb</span>
            <div className="flex gap-3 text-[0.7rem] text-muted-foreground">
              <span>Menu</span>
              <span>About</span>
              <span>Find us</span>
            </div>
          </motion.div>

          <motion.div
            className="relative h-36 overflow-hidden rounded-lg bg-[#CFE3DC]"
            variants={piece}
            initial="hidden"
            animate="show"
            custom={1}
          >
            <svg
              viewBox="0 0 400 140"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <circle cx="320" cy="40" r="22" fill="#F2C230" />
              <path
                d="M0 95 C 60 80, 120 110, 200 92 S 330 80, 400 96 V140 H0Z"
                fill="#8FBFB0"
              />
              <path
                d="M0 112 C 80 100, 150 126, 240 110 S 350 104, 400 114 V140 H0Z"
                fill="#13293D"
                opacity="0.85"
              />
            </svg>
            <p className="absolute left-4 top-4 max-w-[60%] text-lg font-semibold leading-tight text-foreground">
              Coffee &amp; breakfast by the beach
            </p>
          </motion.div>

          <motion.div
            className="flex gap-2"
            variants={piece}
            initial="hidden"
            animate="show"
            custom={2}
          >
            <span className="rounded-md bg-foreground px-3 py-2 text-xs font-medium text-white">
              Book a table
            </span>
            <span className="rounded-md border border-foreground/20 px-3 py-2 text-xs">
              View menu
            </span>
          </motion.div>

          <motion.div
            className="grid grid-cols-3 gap-2 text-[0.7rem] text-muted-foreground"
            variants={piece}
            initial="hidden"
            animate="show"
            custom={3}
          >
            <div className="flex items-center gap-1.5 rounded-md bg-muted p-2">
              <Clock className="h-3.5 w-3.5 shrink-0" /> 6am–2pm
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-muted p-2">
              <MapPin className="h-3.5 w-3.5 shrink-0" /> Burleigh
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-muted p-2">
              <Phone className="h-3.5 w-3.5 shrink-0" /> Call us
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* The payoff: an enquiry arrives */}
      <motion.div
        className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-lg bg-foreground py-3 pl-3 pr-5 text-white shadow-xl sm:-left-10"
        initial={{ opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22, delay: 1.6 }}
        aria-hidden="true"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-bold text-foreground">
          4
        </span>
        <span className="text-sm leading-tight">
          New booking requests
          <span className="block text-white/60">this morning</span>
        </span>
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div>
          <motion.h1
            className="text-[clamp(2.75rem,7vw,5.25rem)]"
            style={{ fontVariationSettings: '"opsz" 96' }}
            variants={text}
            initial="hidden"
            animate="show"
            custom={0}
          >
            Arnav Singh
          </motion.h1>

          <motion.p
            className="mt-3 text-2xl text-muted-foreground md:text-3xl"
            variants={text}
            initial="hidden"
            animate="show"
            custom={1}
          >
            Software engineer on the Gold Coast
          </motion.p>

          <motion.p
            className="mt-8 max-w-[34rem] text-lg"
            variants={text}
            initial="hidden"
            animate="show"
            custom={2}
          >
            Six years of international experience in Australia and Canada,
            building software at Entain, Woolworths and Syndio. I also build
            websites for local businesses: fast, made for phones, and set up
            so customers can find you and get in touch.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row"
            variants={text}
            initial="hidden"
            animate="show"
            custom={3}
          >
            <a href={QUOTE_HREF} className="btn-solid">
              Get a free website quote
            </a>
            <a href="#services" className="btn-line">
              See prices
            </a>
          </motion.div>
        </div>

        <SiteMock />
      </div>
    </section>
  );
}
