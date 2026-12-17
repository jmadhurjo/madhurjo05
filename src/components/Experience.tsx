import { Briefcase } from "lucide-react";
import Reveal from "./Reveal";
import { experience } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section bg-surface">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="h2">Work experience</h2>
        </Reveal>
        <ol className="mt-10 grid gap-5 md:grid-cols-2">
          {experience.map((e, i) => (
            <li key={e.title} className="list-none">
              <Reveal delay={i * 0.08} className="h-full">
              <div className="card h-full bg-bg">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-lavender/30 text-accent"><Briefcase size={22} /></div>
                <h3 className="text-lg font-semibold">{e.title}</h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {e.org}{e.period ? ` · ${e.period}` : ""}
                </p>
                <p className="mt-3 leading-relaxed text-muted">{e.description}</p>
              </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
