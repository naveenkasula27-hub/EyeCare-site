import { useState } from "react";
import { Phone, MapPin, Clock, Mail, CheckCircle2 } from "lucide-react";
import { business } from "../data/site";
import Reveal from "./Reveal";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center max-w-xl mx-auto">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            Get In Touch
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink">
            Book Your Eye Checkup
          </h2>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <Reveal className="space-y-4">
            <div className="flex items-start gap-4 bg-brand-light rounded-2xl p-5">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-white shrink-0">
                <MapPin size={20} />
              </span>
              <div>
                <p className="font-semibold text-ink">Address</p>
                <p className="text-sm text-gray-600 mt-1">
                  {business.address.line1}
                  <br />
                  {business.address.line2}
                  <br />
                  {business.address.line3}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-brand-light rounded-2xl p-5">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-white shrink-0">
                <Clock size={20} />
              </span>
              <div>
                <p className="font-semibold text-ink">Hours</p>
                {business.hours.map((h) => (
                  <p key={h.days} className="text-sm text-gray-600 mt-1">
                    {h.days}: {h.time}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-4 bg-brand-light rounded-2xl p-5">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-white shrink-0">
                <Phone size={20} />
              </span>
              <div>
                <p className="font-semibold text-ink">Phone / WhatsApp</p>
                <a href={`tel:${business.phoneTel}`} className="text-sm text-brand hover:underline mt-1 block">
                  {business.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-brand-light rounded-2xl p-5">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand text-white shrink-0">
                <Mail size={20} />
              </span>
              <div>
                <p className="font-semibold text-ink">Email</p>
                <a href={`mailto:${business.email}`} className="text-sm text-brand hover:underline mt-1 block">
                  {business.email}
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-sm aspect-video">
              <iframe
                title="Anand Super Speciality Eye Hospital location map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  business.mapsEmbedQuery
                )}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={150}>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center bg-brand-light rounded-2xl p-10">
                <CheckCircle2 className="text-brand" size={48} />
                <h3 className="mt-4 text-xl font-bold text-ink">Request Received</h3>
                <p className="mt-2 text-gray-600 text-sm max-w-xs">
                  This is a demo form preview — no data is sent or stored. Please call or
                  WhatsApp us directly to confirm your appointment.
                </p>
                <a
                  href={`tel:${business.phoneTel}`}
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-semibold"
                >
                  <Phone size={16} /> Call Now
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-brand-light rounded-2xl p-6 md:p-8 space-y-4"
              >
                <div>
                  <label className="text-sm font-medium text-ink">Full Name</label>
                  <input
                    required
                    type="text"
                    className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-ink">Phone Number</label>
                  <input
                    required
                    type="tel"
                    className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand"
                    placeholder="10-digit mobile number"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-ink">Reason for Visit</label>
                  <select className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand">
                    <option>Routine Eye Checkup</option>
                    <option>Cataract Consultation</option>
                    <option>Retina / Diabetic Eye Checkup</option>
                    <option>Pediatric Eye Exam</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-ink">Preferred Day</label>
                  <input
                    type="text"
                    className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand"
                    placeholder="e.g. This Saturday morning"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-brand hover:bg-brand-dark text-white font-semibold transition-colors"
                >
                  Request Appointment
                </button>
                <p className="text-xs text-gray-500 text-center">
                  Demo preview only — for a real booking please call {business.phoneDisplay}.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
