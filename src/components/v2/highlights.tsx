import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Check, Search, Star } from "lucide-react";
import { useEffect, useRef } from "react";

// Plays once: a stopwatch runs for the few seconds a visitor gives a site.
function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const t = useMotionValue(0);
  const label = useTransform(t, (v) => `${v.toFixed(1)}s`);
  const width = useTransform(t, [0, 3], ["0%", "100%"]);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      t.set(3);
      return;
    }
    const run = animate(t, 3, { duration: 3, ease: "linear" });
    return () => run.stop();
  }, [inView, reduce, t]);

  return (
    <div ref={ref} className="mx-auto max-w-4xl">
      <h2 className="text-[clamp(1.75rem,4.2vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
        Most people find a local business on their phone, in a few seconds.{" "}
        <span className="text-muted-foreground">
          Your website has that long to make them call, book or walk in.
        </span>
      </h2>
      <div className="mt-12 flex items-center gap-5" aria-hidden="true">
        <motion.span className="w-16 text-2xl font-semibold tabular-nums tracking-tight">
          {label}
        </motion.span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
          <motion.div className="h-full rounded-full bg-primary" style={{ width }} />
        </div>
      </div>
    </div>
  );
}

function Tile({
  className = "",
  title,
  text,
  children,
}: {
  className?: string;
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`tile flex flex-col p-8 md:p-10 ${className}`}>
      <h3 className="text-[1.75rem] md:text-[2rem]">{title}</h3>
      <p className="mt-3 max-w-sm text-lg opacity-75">{text}</p>
      {children && <div className="mt-8 flex flex-1 items-end">{children}</div>}
    </div>
  );
}

export default function Highlights() {
  return (
    <section id="websites" className="py-24 md:py-36">
      <div className="wrap">
        <Statement />

        <div className="mt-24 grid gap-4 md:mt-32 md:grid-cols-6 md:gap-5">
          <Tile
            className="bg-[hsl(var(--sand))] md:col-span-4"
            title="Made for phones first."
            text="Big tap targets, fast loading on mobile data, and your phone number one tap away."
          >
            <div className="flex w-full items-end justify-center gap-4">
              {[72, 100, 86].map((h, i) => (
                <div
                  key={i}
                  className="w-[28%] max-w-[120px] rounded-t-2xl border-x-[6px] border-t-[6px] border-[#2A1E17] bg-white"
                  style={{ height: `${h + 60}px` }}
                >
                  <div className="m-2 h-8 rounded-md bg-[#E6F0EF]" />
                  <div className="mx-2 h-2 w-2/3 rounded bg-[#2A1E17]/15" />
                  <div className="mx-2 mt-1.5 h-2 w-1/2 rounded bg-[#2A1E17]/15" />
                  {i === 1 && (
                    <div className="mx-2 mt-3 rounded-full bg-primary py-1.5 text-center text-[10px] text-white">
                      Call now
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Tile>

          <Tile
            className="bg-[hsl(var(--mist))] md:col-span-2"
            title="Found on Google."
            text="Set up so you show up when someone nearby searches for what you do."
          >
            <div className="w-full rounded-2xl bg-white p-4 text-sm shadow-sm">
              <div className="flex items-center gap-2 rounded-full bg-[#F3F1EE] px-3 py-2 text-muted-foreground">
                <Search className="h-3.5 w-3.5" /> café burleigh heads
              </div>
              <p className="mt-3 font-semibold">Salt &amp; Crumb</p>
              <p className="flex items-center gap-1 text-muted-foreground">
                4.9 <Star className="h-3 w-3 fill-[#E9B872] text-[#E9B872]" />
                <span>· Open now</span>
              </p>
            </div>
          </Tile>

          <Tile
            className="bg-foreground text-background md:col-span-2"
            title="Bookings built in."
            text="Tables, appointments or quote requests, straight from the site to you."
          >
            <div className="flex flex-wrap gap-2">
              {["7:30", "8:00", "8:30", "9:00", "9:30"].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-full px-4 py-2 text-sm ${
                    i === 2
                      ? "bg-accent text-foreground"
                      : "bg-white/10 text-white/80"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </Tile>

          <Tile
            className="border md:col-span-2"
            title="Looked after."
            text="I handle hosting, security and updates, so you never have to think about it."
          >
            <ul className="space-y-2">
              {["Hosting and security", "Backups", "Changes when you need them"].map(
                (x) => (
                  <li key={x} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" /> {x}
                  </li>
                )
              )}
            </ul>
          </Tile>

          <Tile
            className="bg-[hsl(var(--sand))] md:col-span-2"
            title="Yours to keep."
            text="Your domain, your content, your site. You deal with one person, start to finish."
          />
        </div>
      </div>
    </section>
  );
}
