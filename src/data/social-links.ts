import { profile } from "./profile";

// Instagram is intentionally empty until a real URL is supplied.
// Set NEXT_PUBLIC_INSTAGRAM_URL in your environment, or paste the URL below.
const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "";

export const socialLinks = {
  facebook: "https://www.facebook.com/jannatul.maowa.madhurjo",
  linkedin: "https://www.linkedin.com/in/j-maowa-madhurjo-028763449",
  instagram,
  email: `mailto:${profile.email}`,
  whatsapp: `https://wa.me/${profile.whatsappInternational}`,
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${profile.whatsappInternational}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
