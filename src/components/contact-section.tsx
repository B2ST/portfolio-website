import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, MessageSquare, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  EMAIL,
  LINKEDIN,
  PHONE_DISPLAY,
  PHONE_TEL,
  WEB3FORMS_KEY,
} from "@/lib/contact";

const NEEDS = [
  "A new website",
  "Redo my current website",
  "A custom build or integration",
  "An engineer for my team",
  "Something else",
];

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-md border border-foreground/15 bg-white px-4 py-3 text-foreground placeholder:text-foreground/40 transition-colors focus:border-foreground focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent";

function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.botcheck) return;

    // No form service configured yet: hand the message to the email app instead.
    if (!WEB3FORMS_KEY) {
      const body = [
        `Name: ${data.name}`,
        `Business: ${data.business || "-"}`,
        `Phone or email: ${data.contact}`,
        `Looking for: ${data.need}`,
        "",
        data.message,
      ].join("\n");
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
        `${data.need}: ${data.business || data.name}`
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `${data.need}: ${data.business || data.name}`,
          from_name: "arnavsingh.vercel.app",
          ...data,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <motion.div
        className="rounded-xl bg-white p-8 text-foreground"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-5 text-2xl">Message sent</h3>
        <p className="mt-2 text-muted-foreground">
          Thanks. I'll get back to you within a day, usually sooner. If it's
          urgent, call or text {PHONE_DISPLAY}.
        </p>
        <button className="link mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl bg-white p-6 text-foreground sm:p-8"
      aria-label="Request a quote"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Your name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">
            Business <span className="font-normal text-muted-foreground">(optional)</span>
          </span>
          <input name="business" autoComplete="organization" className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">
            Phone or email
          </span>
          <input
            name="contact"
            required
            autoComplete="email"
            placeholder="So I can get back to you"
            className={field}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">
            What are you looking for?
          </span>
          <select name="need" className={field} defaultValue={NEEDS[0]}>
            {NEEDS.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">
            Tell me a little about it
          </span>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="What your business does, and your current website if you have one"
            className={field}
          />
        </label>
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-solid mt-6 w-full disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="mt-3 text-sm text-red-700" role="alert">
          That didn't send. Try again, or email {EMAIL} directly.
        </p>
      )}
      <p className="mt-3 text-sm text-muted-foreground">
        I reply within a day. The first chat is free.
      </p>
    </form>
  );
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="bg-foreground text-background">
      <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="text-4xl md:text-6xl">
            Need a website, or an engineer for your team?
          </h2>
          <p className="mt-6 max-w-md text-lg text-background/70">
            Tell me a bit about your business and I'll come back with a fixed
            quote. Prefer to talk? Call or text me.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={`tel:${PHONE_TEL}`}
              className="btn bg-accent text-foreground hover:bg-[hsl(45_88%_64%)]"
            >
              <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
            </a>
            <a
              href={`sms:${PHONE_TEL}`}
              className="btn border border-background/25 hover:border-background"
            >
              <MessageSquare className="h-4 w-4" /> Send a text
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-background/80">
            <button
              onClick={copy}
              className="inline-flex items-center gap-2 hover:text-background"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "done" : "copy"}
                  className="inline-flex items-center gap-2"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-accent" /> Email copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> {EMAIL}
                    </>
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-background">
              LinkedIn
            </a>
          </div>
        </div>

        <QuoteForm />
      </div>

      <div className="wrap flex flex-col justify-between gap-2 border-t border-background/15 py-8 pb-24 text-sm text-background/60 sm:flex-row md:pb-8">
        <p>© {new Date().getFullYear()} Arnav Singh</p>
        <p>Based on the Gold Coast, Queensland</p>
      </div>
    </section>
  );
}
