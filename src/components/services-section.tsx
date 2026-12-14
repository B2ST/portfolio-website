import { Check } from "lucide-react";
import { SERVICES } from "../constants";
import { QUOTE_HREF } from "@/lib/contact";


export default function ServicesSection() {
  return (
    <section id="services" className="bg-muted py-24 md:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="text-4xl md:text-5xl">
              Websites for local businesses
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Cafés, tradies, salons, clinics and gyms. When someone nearby
              searches for what you do, your site should show up, load
              instantly and make it easy to call or book.
            </p>
          </div>

          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {SERVICES.reasons.map((r) => (
              <div key={r.title}>
                <dt className="font-semibold">{r.title}</dt>
                <dd className="mt-1 text-muted-foreground">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Prices */}
        <p className="mt-20 max-w-2xl rounded-md border-l-4 border-accent bg-background px-5 py-4">
          {SERVICES.intro}
        </p>
        <div className="mt-6 grid overflow-hidden rounded-xl border bg-background md:grid-cols-3">
          {SERVICES.packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`flex flex-col p-8 ${
                pkg.highlight
                  ? "bg-foreground text-background"
                  : "border-b md:border-b-0 md:border-r last:border-0"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl">{pkg.name}</h3>
                {pkg.highlight && (
                  <span className="rounded bg-accent px-2 py-0.5 text-sm font-medium text-foreground">
                    Recommended
                  </span>
                )}
              </div>
              <p className="mt-6">
                <span className="text-5xl font-semibold tracking-tight">
                  {pkg.price}
                </span>
                <span
                  className={`ml-2 ${
                    pkg.highlight ? "text-background/60" : "text-muted-foreground"
                  }`}
                >
                  {pkg.note}
                </span>
              </p>
              <p
                className={`mt-4 ${
                  pkg.highlight ? "text-background/75" : "text-muted-foreground"
                }`}
              >
                {pkg.blurb}
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check
                      className={`mt-1 h-4 w-4 shrink-0 ${
                        pkg.highlight ? "text-accent" : "text-foreground/50"
                      }`}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={QUOTE_HREF}
                className={`mt-10 ${
                  pkg.highlight
                    ? "btn bg-accent text-foreground hover:bg-[hsl(45_88%_64%)]"
                    : "btn-line"
                }`}
              >
                Ask about {pkg.name}
              </a>
            </div>
          ))}
        </div>
        <p className="mt-5 text-muted-foreground">
          Prices are starting points in AUD, with half paid upfront and half at
          launch. Two rounds of changes are included. {SERVICES.carePlus}
        </p>

        <div className="mt-16 grid gap-6 rounded-xl bg-foreground p-8 text-background md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:p-10">
          <div>
            <h3 className="text-2xl md:text-3xl">{SERVICES.custom.title}</h3>
            <p className="mt-3 max-w-2xl text-background/75">
              {SERVICES.custom.text}
            </p>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <p className="text-3xl font-semibold tracking-tight">
              {SERVICES.custom.price}
            </p>
            <a
              href={QUOTE_HREF}
              className="btn bg-accent text-foreground hover:bg-[hsl(45_88%_64%)]"
            >
              Talk about a custom build
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="text-2xl md:text-3xl">{SERVICES.monthly.title}</h3>
            <p className="mt-4 max-w-md text-muted-foreground">
              {SERVICES.monthly.text}
            </p>
            <a href={QUOTE_HREF} className="link mt-6 inline-block">
              Ask about paying monthly
            </a>
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl">Add-ons</h3>
            <dl className="mt-4">
              {SERVICES.addons.map((a) => (
                <div
                  key={a.name}
                  className="flex justify-between gap-6 border-b py-3 last:border-0"
                >
                  <dt>{a.name}</dt>
                  <dd className="shrink-0 text-muted-foreground">{a.price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Process */}
        <h3 className="mt-24 text-2xl md:text-3xl">How it works</h3>
        <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {SERVICES.steps.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-foreground pt-5">
              <span className="text-sm text-muted-foreground">Step {i + 1}</span>
              <p className="mt-1 text-lg font-semibold">{s.title}</p>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
