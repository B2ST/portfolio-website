import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { EXPERIENCE, RESEARCH } from "../constants";

// Each detail reads "Headline: description". Show the headline, expand for the rest.
function split(detail: string) {
  const i = detail.indexOf(": ");
  return i === -1
    ? { head: detail, body: "" }
    : { head: detail.slice(0, i), body: detail.slice(i + 2) };
}

function Highlight({ detail }: { detail: string }) {
  const [open, setOpen] = useState(false);
  const { head, body } = split(detail);

  return (
    <li className="border-b last:border-0">
      <button
        className="group flex w-full items-start justify-between gap-6 py-4 text-left"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="transition-colors group-hover:text-foreground">
          {head}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="mt-1 shrink-0 text-muted-foreground group-hover:text-foreground"
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-5 text-muted-foreground">{body}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t py-24 md:py-32">
      <div className="wrap">
        <h2 className="text-4xl md:text-5xl">Experience</h2>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Six years of remote engineering for teams in Australia and Canada.
          Open any line for the detail.
        </p>

        <ol className="mt-16">
          {EXPERIENCE.map((job) => (
            <li
              key={job.company}
              className="grid gap-4 border-t py-10 md:grid-cols-[13rem_1fr] md:gap-10"
            >
              <div className="text-muted-foreground">
                <p className="capitalize">{job.period.toLowerCase()}</p>
                <p>{job.location}</p>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl">{job.company}</h3>
                <p className="mt-1 text-muted-foreground">{job.role}</p>
                <ul className="mt-4">
                  {job.details.map((d) => (
                    <Highlight key={d} detail={d} />
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">
                  {job.tech.join(", ")}
                </p>
              </div>
            </li>
          ))}

          <li className="grid gap-4 border-y py-10 md:grid-cols-[13rem_1fr] md:gap-10">
            <div className="text-muted-foreground">
              <p>2020</p>
              <p>Published research</p>
            </div>
            <div>
              <h3 className="max-w-2xl text-xl md:text-2xl">
                <a
                  href={RESEARCH.link}
                  target="_blank"
                  rel="noreferrer"
                  className="link"
                >
                  {RESEARCH.title}
                </a>
              </h3>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {RESEARCH.description} Presented at ICUAS 2020, published on
                IEEE Xplore.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
