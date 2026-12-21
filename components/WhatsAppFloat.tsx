import { generalEnquiry } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppFloat() {
  return (
    <a
      href={generalEnquiry}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vani Sarees on WhatsApp (opens in a new tab)"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-lg shadow-black/20 transition-transform duration-300 hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
