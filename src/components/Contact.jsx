import { useEffect, useState } from "react";
import { Phone, MapPin, Clock, Mail, CheckCircle2 } from "lucide-react";
import { business } from "../data/site";
import Reveal from "./Reveal";

const REASONS = [
  "Routine Eye Checkup",
  "Cataract Consultation",
  "Retina / Diabetic Eye Checkup",
  "Pediatric Eye Exam",
  "Other",
];

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState(REASONS[0]);
  const [date, setDate] = useState(todayStr());
  const [slot, setSlot] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setLoadingSlots(true);
    setSlot(null);
    fetch(`${business.bookingApi}/available-slots?date=${date}`)
      .then((r) => r.json())
      .then((data) => setSlots(Array.isArray(data) ? data : []))
      .catch(() => setSlots([]))
      .finally(() => setLoadingSlots(false));
  }, [date]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!slot) {
      setError("Please pick a time slot.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${business.bookingApi}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name,
          customer_phone: phone,
          service_name: reason,
          appointment_date: date,
          appointment_slot: slot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not book that slot. Please try another.");
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please call or WhatsApp us instead.");
    } finally {
      setSubmitting(false);
    }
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
                <h3 className="mt-4 text-xl font-bold text-ink">Appointment Booked!</h3>
                <p className="mt-2 text-gray-600 text-sm max-w-xs">
                  You'll get a WhatsApp confirmation on {phone} shortly. See you then!
                </p>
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
                    minLength={2}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-ink">WhatsApp Number</label>
                  <input
                    required
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit mobile number"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand"
                    placeholder="10-digit mobile number"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-ink">Reason for Visit</label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    aria-label="Reason for Visit"
                    className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand"
                  >
                    {REASONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-ink">Date</label>
                  <input
                    type="date"
                    value={date}
                    min={todayStr()}
                    onChange={(e) => setDate(e.target.value)}
                    aria-label="Preferred Appointment Date"
                    className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-ink">Available Times</label>
                  {loadingSlots ? (
                    <p className="mt-2 text-sm text-gray-500">Loading slots...</p>
                  ) : slots.length === 0 ? (
                    <p className="mt-2 text-sm text-gray-500">No slots found for this date.</p>
                  ) : (
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {slots.map((s) => (
                        <button
                          type="button"
                          key={s.time}
                          disabled={s.full}
                          onClick={() => setSlot(s.time)}
                          className={`text-xs py-2 rounded-lg border transition-colors ${
                            s.full
                              ? "border-gray-200 text-gray-300 line-through cursor-not-allowed"
                              : slot === s.time
                              ? "bg-brand text-white border-brand"
                              : "border-gray-200 text-ink hover:border-brand"
                          }`}
                        >
                          {s.time12}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-full bg-brand hover:bg-brand-dark text-white font-semibold transition-colors disabled:opacity-60"
                >
                  {submitting ? "Booking..." : "Request Appointment"}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
