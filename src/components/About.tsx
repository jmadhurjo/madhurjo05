import { MapPin, GraduationCap, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import { profile, education } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="eyebrow">About Me</p>
          <h2 className="h2">Creative thinking, clear marketing</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {profile.about.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="card space-y-5">
            <li className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-accent" size={20} /><div><p className="text-sm text-muted">Location</p><p className="font-medium">{profile.location}</p></div></li>
            <li className="flex gap-3"><GraduationCap className="mt-0.5 shrink-0 text-accent" size={20} /><div><p className="text-sm text-muted">Studying</p><p className="font-medium">{education.degree} in {education.department}</p></div></li>
            <li className="flex gap-3"><Sparkles className="mt-0.5 shrink-0 text-accent" size={20} /><div><p className="text-sm text-muted">Brand</p><p className="font-medium">{profile.brand}</p></div></li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
