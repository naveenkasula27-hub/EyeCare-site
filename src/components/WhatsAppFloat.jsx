import { MessageCircle, Phone } from "lucide-react";
import { business } from "../data/site";

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={`tel:${business.phoneTel}`}
        aria-label="Call now"
        className="grid place-items-center w-14 h-14 rounded-full bg-brand text-white shadow-lg hover:scale-110 transition-transform animate-float"
      >
        <Phone size={24} />
      </a>
      <a
        href={`https://wa.me/${business.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20book%20an%20eye%20checkup.`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  );
}
