import { Link } from "react-router-dom";
import { business } from "../data/site";

export default function Terms() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20 md:py-28">
      <Link to="/" className="text-brand font-semibold hover:underline">
        ← Back to Home
      </Link>
      <h1 className="mt-6 text-3xl md:text-4xl font-bold text-ink">Terms &amp; Conditions</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-ink">1. Appointment Bookings</h2>
          <p className="mt-2">
            Booking an appointment through this website reserves a time slot with{" "}
            {business.name}. A booking is confirmed once you receive a WhatsApp confirmation
            message. Appointment times are subject to availability and may occasionally need to
            be adjusted by the hospital; we will notify you by phone or WhatsApp if this happens.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">2. Cancellations</h2>
          <p className="mt-2">
            You may request to cancel a booked appointment at any time by contacting us or
            through the cancellation option on our booking page. Cancellation requests are
            reviewed and confirmed by the hospital before the slot is released. There is no
            cancellation fee for appointment bookings made through this website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">3. Consultation &amp; Treatment Fees</h2>
          <p className="mt-2">
            Consultation, procedure, and treatment fees are determined at the hospital at the
            time of your visit and are not processed or collected through this website.
            Information about services on this site is for general guidance only and does not
            constitute a price quote or medical advice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">4. Medical Disclaimer</h2>
          <p className="mt-2">
            Content on this website is for informational purposes only and is not a substitute
            for professional medical advice, diagnosis, or treatment. Always consult Dr. Anand
            Manne or another qualified physician regarding any medical condition.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">5. Limitation of Liability</h2>
          <p className="mt-2">
            {business.name} is not liable for any indirect or consequential loss arising from
            use of this website, including booking errors caused by incorrect contact details
            provided by the visitor. We are not responsible for delays or failures in WhatsApp
            message delivery caused by third-party networks.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">6. Contact Us</h2>
          <p className="mt-2">
            For any questions about these Terms, contact us at{" "}
            <a href={`tel:${business.phoneTel}`} className="text-brand hover:underline">
              {business.phoneDisplay}
            </a>{" "}
            or{" "}
            <a href={`mailto:${business.email}`} className="text-brand hover:underline">
              {business.email}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
