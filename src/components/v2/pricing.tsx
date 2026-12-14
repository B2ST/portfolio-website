import { Check } from "lucide-react";
import { ADDONS, CARE, FOUNDING, MONTHLY, PLANS } from "../../constants";
import { QUOTE_HREF } from "@/lib/contact";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-[hsl(var(--sand))] py-24 md:py-36">
      <div className="wrap">
        <div className="text-center">
          <h2 className="text-[clamp(2.5rem,6vw,4.5rem)]">Pick your fit.</h2>
          <p className="mx-auto mt-4 max-w-lg text-xl text-muted-foreground">
            Fixed prices in AUD. Half upfront, half at launch, with two rounds
            of changes included.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3 md:gap-5">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`tile flex flex-col bg-white p-8 text-center md:p-9 ${
                p.highlight ? "ring-2 ring-primary" : ""
              }`}
            >
              <p className="h-5 text-sm font-medium text-primary">
                {p.highlight ? "Most popular" : ""}
              </p>
              <h3 className="mt-2 text-3xl">{p.name}</h3>
              <p className="mx-auto mt-3 max-w-[17rem] text-muted-foreground">
                {p.blurb}
              </p>
              <p className="mt-6 text-lg">
                From <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
              </p>
              <p className="mt-1 h-5 text-sm text-muted-foreground">
                {p.founding ? `${p.founding} for founding clients` : "Quoted for your project"}
              </p>
              <a
                href={QUOTE_HREF}
                className={`mt-6 ${p.highlight ? "btn-solid" : "btn bg-foreground/[0.06] hover:bg-foreground/10"}`}
              >
                Get a quote
              </a>
              <ul className="mt-8 flex-1 border-t pt-2 text-left">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 border-b py-3 last:border-0">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-muted-foreground">
          {FOUNDING}
        </p>

        <div className="mt-16 grid gap-4 md:grid-cols-2 md:gap-5">
          <div className="tile bg-white p-8 md:p-10">
            <h3 className="text-2xl md:text-3xl">Care plans</h3>
            <div className="mt-6 space-y-6">
              {CARE.map((c) => (
                <div key={c.name} className="flex items-baseline justify-between gap-6 border-b pb-6 last:border-0 last:pb-0">
                  <div>
                    <p className="text-lg font-semibold">{c.name}</p>
                    <p className="mt-1 text-muted-foreground">{c.text}</p>
                  </div>
                  <p className="shrink-0 text-lg">
                    <span className="text-2xl font-semibold">{c.price}</span>
                    <span className="text-muted-foreground">/mo</span>
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 rounded-2xl bg-[hsl(var(--mist))] p-5 text-[0.95rem]">
              {MONTHLY}
            </p>
          </div>

          <div className="tile bg-white p-8 md:p-10">
            <h3 className="text-2xl md:text-3xl">Add-ons</h3>
            <dl className="mt-4">
              {ADDONS.map((a) => (
                <div key={a.name} className="flex justify-between gap-6 border-b py-4 last:border-0">
                  <dt>{a.name}</dt>
                  <dd className="shrink-0 text-muted-foreground">{a.price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
