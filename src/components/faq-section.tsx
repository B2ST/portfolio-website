import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { FAQ } from "../constants";

// Answers are always in the HTML (so search engines and AI tools can read them)
// and are only visually collapsed until opened.
function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className="border-b">
      <button
        className="flex w-full items-start justify-between gap-6 py-5 text-left text-lg font-medium"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
      >
        {q}
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="mt-1.5 shrink-0 text-muted-foreground"
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>
      <motion.div
        id={id}
        role="region"
        aria-hidden={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
        className="overflow-hidden"
        style={{ height: 0, opacity: 0 }}
      >
        <p className="max-w-2xl pb-6 text-muted-foreground">{a}</p>
      </motion.div>
    </li>
  );
}

export default function FaqSection() {
  return (
    <section id="faq" className="bg-[hsl(var(--sand))] py-24 md:py-36">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 className="text-[clamp(2.5rem,5.5vw,4rem)]">Questions,<br />answered.</h2>
        <ul className="border-t">
          {FAQ.map((f) => (
            <Item key={f.q} {...f} />
          ))}
        </ul>
      </div>
    </section>
  );
}
