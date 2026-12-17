import { Megaphone, Palette, PenLine } from "lucide-react";
import Reveal from "./Reveal";
import { skillGroups } from "@/data/profile";

const icons = { megaphone: Megaphone, palette: Palette, pen: PenLine };

export default function Skills() {
  return (
    <section id="skills" className="section bg-surface">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="h2">What I work with</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <Reveal key={g.title} delay={i * 0.08}>
                <div className="card h-full bg-bg">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-lavender/30 text-accent"><Icon size={22} /></div>
                  <h3 className="text-lg font-semibold">{g.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <li key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">{s}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
