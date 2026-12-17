import { MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { serviceIcons } from "./Icons";
import { services, serviceMessage } from "@/data/services";
import { whatsappLink } from "@/data/social-links";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Services</p>
          <h2 className="h2">How I can help your brand</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">Tap Order Now to start a WhatsApp chat with the service already filled in.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal key={s.id} delay={(i % 4) * 0.05}>
                <article className="card flex h-full flex-col transition-shadow hover:shadow-soft">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-blush/40 text-accent"><Icon className="h-5 w-5" /></div>
                  <h3 className="text-base font-semibold leading-snug">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
                  <a
                    href={whatsappLink(serviceMessage(s.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${s.title} on WhatsApp`}
                    className="btn-outline mt-5 !py-2.5"
                  >
                    <MessageCircle size={16} /> Order Now
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
