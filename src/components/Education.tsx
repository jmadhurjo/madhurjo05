import { GraduationCap, BookOpenCheck } from "lucide-react";
import Reveal from "./Reveal";
import { education, training } from "@/data/profile";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Education & Training</p>
          <h2 className="h2">Learning journey</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="card h-full">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-blush/40 text-accent"><GraduationCap size={22} /></div>
              <h3 className="text-lg font-semibold">{education.degree}, {education.department}</h3>
              <p className="mt-1 text-muted">{education.institution}</p>
              <p className="mt-3 text-sm font-medium text-accent">{education.start} – Expected {education.expectedGraduation}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card h-full">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-blush/40 text-accent"><BookOpenCheck size={22} /></div>
              <h3 className="text-lg font-semibold">{training.name}</h3>
              <p className="mt-1 text-muted">{training.institute}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
