import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/data/social-links";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hello, I found your portfolio website and would like to know more.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
