import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useRef } from "react";
import { QUOTE_HREF } from "@/lib/contact";
import { CafeDesktop, CafePhone } from "./cafe-site";

const EASE = [0.2, 0, 0, 1] as const;

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start end", "center center"],
  });

  // Apple-style settle: the laptop tilts up and grows into place, the phone rises past it.
  const tilt = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [140, 0]);
  const shadow = useTransform(scrollYProgress, [0, 1], [0.05, 0.22]);
  const boxShadow = useTransform(
    shadow,
    (o) => `0 40px 80px -30px rgba(42,30,23,${o})`
  );

  return (
    <section id="home" className="overflow-hidden pt-32 md:pt-40">
      <div className="wrap text-center">
        <motion.h1
          className="mx-auto max-w-4xl text-[clamp(2.75rem,8vw,6rem)]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          Websites,
          <br />
          freshly made.
        </motion.h1>
        <motion.p
          className="mx-auto mt-6 max-w-xl text-xl text-muted-foreground md:text-2xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        >
          For Gold Coast cafés, tradies and local businesses. Built by a
          software engineer, priced for small business.
        </motion.p>
        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        >
          <a href={QUOTE_HREF} className="btn-solid px-7">
            Get a free quote
          </a>
          <a href="#pricing" className="chev text-lg">
            See pricing <ChevronRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      {/* Device stage */}
      <div
        ref={stage}
        className="wrap relative mt-16 pb-24 md:mt-24 md:pb-36"
        style={{ perspective: "1600px" }}
        aria-label="Example: a café website on a laptop and a phone"
        role="img"
      >
        <motion.div
          className="relative mx-auto w-[92%] max-w-[880px]"
          style={{ rotateX: tilt, scale, transformOrigin: "50% 100%" }}
        >
          <motion.div
            className="rounded-[1.4rem] bg-[#1d1712] p-[1.4%]"
            style={{ boxShadow }}
          >
            <div className="aspect-[16/10] overflow-hidden rounded-[0.9rem]">
              <CafeDesktop />
            </div>
          </motion.div>
          <div className="mx-auto h-[14px] w-[108%] -translate-x-[3.7%] rounded-b-[1.2rem] bg-gradient-to-b from-[#d9d3cc] to-[#b9b1a8]" />
        </motion.div>

        <motion.div
          className="absolute bottom-16 right-[4%] w-[26%] max-w-[210px] md:bottom-24 md:right-[8%]"
          style={{ y: phoneY }}
        >
          <div className="rounded-[2rem] bg-[#1d1712] p-[5%] shadow-[0_30px_60px_-20px_rgba(42,30,23,0.45)]">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.6rem]">
              <span className="absolute left-1/2 top-[2.5%] z-10 h-[3.5%] w-[32%] -translate-x-1/2 rounded-full bg-[#1d1712]" />
              <CafePhone />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
