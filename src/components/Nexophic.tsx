import Image from "next/image";
import { MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/data/profile";
import { whatsappLink } from "@/data/social-links";

const focus = ["Social Media Marketing", "Facebook Page Optimization", "SEO", "Facebook Ads Setup", "Graphic Design", "Content Writing"];

export default function Nexophic() {
  return (
    <section id="nexophic" className="section">
      <div className="container-x">
        <Reveal>
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-lavender/25 to-blush/25 p-6 sm:p-10 lg:grid-cols-[auto_1fr]">
            <Image
              src={profile.nexophicLogo}
              alt="Nexophic logo"
              width={2000}
              height={2000}
              sizes="220px"
              className="mx-auto h-auto w-44 rounded-2xl shadow-soft sm:w-56"
            />
            <div>
              <p className="eyebrow">My Brand</p>
              <h2 className="h2">Nexophic</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                Nexophic is my digital marketing brand, where I combine marketing activities and creative design to help businesses build a stronger online presence.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {focus.map((f) => (
                  <li key={f} className="rounded-full border border-line bg-bg/70 px-3 py-1 text-sm text-muted">{f}</li>
                ))}
              </ul>
              <a
                href={whatsappLink("Hello, I would like to ask about Nexophic digital marketing services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7"
              >
                <MessageCircle size={16} /> Contact Nexophic
              </a>
              <p className="mt-4 text-sm text-muted">See Nexophic designs in the portfolio above.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
