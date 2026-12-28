import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { business } from "../data/site";

export default function BookCTA({
  title = "Ready to Book Your Appointment?",
  subtitle = "Pick a slot online, or call/WhatsApp us — we'll confirm the same day.",
  className = "",
}) {
  return (
    <div
      className={`rounded-2xl bg-brand text-white px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6 ${className}`}
    >
      <div className="text-center md:text-left">
        <p className="font-display font-bold text-xl md:text-2xl flex items-center justify-center md:justify-start gap-2">
          <CalendarCheck size={22} className="text-accent" /> {title}
        </p>
        <p className="mt-1 text-white/80 text-sm md:text-base">{subtitle}</p>
      </div>
      <div className="flex gap-3 shrink-0">
        <a
          href={business.bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-dark text-white font-semibold transition-colors"
        >
          <Phone size={18} /> Book Appointment
        </a>
        <a
          href={`https://wa.me/${business.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20book%20an%20eye%20checkup%20at%20Anand%20Super%20Speciality%20Eye%20Hospital.`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/40 hover:bg-white/20 text-white font-semibold transition-colors"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
      </div>
    </div>
  );
}
