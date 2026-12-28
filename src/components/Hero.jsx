import { motion } from "framer-motion";
import { Phone, MessageCircle, Star, CalendarHeart } from "lucide-react";
import { business } from "../data/site";
import { img } from "../assets/images";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden bg-gradient-to-b from-brand-light to-white"
    >
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-brand/15 animate-blob"
        aria-hidden
      />
      <div
        className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-accent/15 animate-blob"
        style={{ animationDelay: "2s" }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 bg-brand/10 text-brand-dark text-sm font-semibold px-4 py-1.5 rounded-full">
              <Star size={14} className="fill-accent text-accent" />
              {business.rating.value}/5 · {business.rating.count}+ Google Reviews
            </span>
            <span className="inline-flex items-center gap-2 bg-accent/15 text-accent-dark text-sm font-semibold px-4 py-1.5 rounded-full">
              <CalendarHeart size={14} />
              {business.promo}
            </span>
          </div>

          <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight text-ink leading-[1.08]">
            See Your World <span className="text-brand">Clearly Again</span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed max-w-md">
            {business.name} brings AIIMS- and LVPEI-trained expertise to Medak —
            cataract, retina, laser and complete family eye care, all under one roof.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent hover:bg-accent-dark text-white font-semibold shadow-lg shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              <Phone size={18} /> Book Appointment
            </a>
            <a
              href={`https://wa.me/${business.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20book%20an%20eye%20checkup%20at%20Anand%20Super%20Speciality%20Eye%20Hospital.`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border-2 border-brand text-brand font-semibold transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            {business.address.line2}, {business.address.line3}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square">
            <img
              src={img("doctor-exam.jpg")}
              alt="Dr. Anand Manne examining a patient's eye with a slit lamp"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 max-w-[220px]"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
              <img src={img("doctor-portrait.jpg")} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-ink">Dr. Anand Manne</p>
              <p className="text-xs text-gray-500">Ex-AIIMS · Ex-LVPEI</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
