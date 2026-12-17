import { ArrowUp } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon } from "./Icons";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";

const nav = [
  ["#home", "Home"], ["#about", "About"], ["#services", "Services"],
  ["#portfolio", "Portfolio"], ["#experience", "Experience"], ["#contact", "Contact"],
];

export default function Footer() {
  const social = [
    { href: socialLinks.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: socialLinks.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: socialLinks.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: socialLinks.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-x grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">{profile.name}</p>
          <p className="mt-1 text-muted">{profile.title}</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold">Quick Navigation</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted">
            {nav.map(([href, label]) => (
              <li key={href}><a href={href} className="hover:text-accent">{label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold">Follow & Connect</p>
          <ul className="mt-3 flex gap-3">
            {social.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-accent hover:text-accent">
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex items-center justify-between py-5 text-sm text-muted">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#home" className="inline-flex items-center gap-1 hover:text-accent"><ArrowUp size={16} /> Back to Top</a>
        </div>
      </div>
    </footer>
  );
}
