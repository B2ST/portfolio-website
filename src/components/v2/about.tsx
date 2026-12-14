import { STEPS } from "../../constants";
import { BRAND_SHORT } from "@/lib/contact";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <h2 className="text-[clamp(2.5rem,5.5vw,4rem)]">
            One person,
            <br />
            start to finish.
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground md:pt-3">
            <p>
              {BRAND_SHORT} is a one-person studio on the Gold Coast. I'm a software
              engineer with six years of international experience across
              Australia and Canada, building software used by hundreds of
              thousands of people at Entain (Ladbrokes), Woolworths and Syndio.
            </p>
            <p>
              Now I bring that to local businesses. No account managers, no
              offshore handoffs. You talk to the person building your site, from
              the first chat to launch day and after.
            </p>
          </div>
        </div>

        <ol className="mt-20 grid gap-4 sm:grid-cols-2 md:mt-28 lg:grid-cols-4 lg:gap-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="tile bg-[hsl(var(--mist))] p-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-semibold text-primary">
                {i + 1}
              </span>
              <p className="mt-6 text-xl font-semibold tracking-tight">{s.title}</p>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
