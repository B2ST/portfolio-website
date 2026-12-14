import { SKILLS } from "../constants";

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-muted py-24 md:py-32">
      <div className="wrap">
        <h2 className="text-4xl md:text-5xl">Skills</h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => (
            <div key={s.group}>
              <h3 className="border-b-2 border-foreground pb-3 text-lg">
                {s.group}
              </h3>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
