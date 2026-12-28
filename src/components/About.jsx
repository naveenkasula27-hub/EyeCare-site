import { GraduationCap, HeartPulse, Sparkles } from "lucide-react";
import { business, doctor } from "../data/site";
import { img } from "../assets/images";
import Reveal from "./Reveal";

const points = [
  { icon: GraduationCap, text: "Trained at AIIMS New Delhi & LVPEI" },
  { icon: HeartPulse, text: "Compassionate, patient-first care" },
  { icon: Sparkles, text: "Modern diagnostic & surgical equipment" },
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-brand-light">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <Reveal className="relative">
          <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/5]">
            <img
              src={img("doctor-portrait.jpg")}
              alt={`${doctor.name}, ${doctor.role} at ${business.name}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-lg px-5 py-4 hidden sm:block">
            <p className="text-2xl font-bold text-brand">4.9★</p>
            <p className="text-xs text-gray-500">Google Rating</p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            Meet Your Doctor
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink">{doctor.name}</h2>
          <p className="mt-1 text-brand font-semibold">{doctor.credentials}</p>
          <p className="text-gray-500 text-sm mt-0.5">{doctor.background}</p>

          <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed">
            {doctor.bio}
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.text} className="flex items-center gap-3">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-brand/10 text-brand shrink-0">
                    <Icon size={18} />
                  </span>
                  <span className="text-ink font-medium">{p.text}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-8">
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent hover:bg-accent-dark text-white font-semibold shadow-md transition-transform hover:-translate-y-0.5"
            >
              Book an Appointment with Dr. Manne
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
