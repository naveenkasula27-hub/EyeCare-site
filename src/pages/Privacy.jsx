import { Link } from "react-router-dom";
import { business } from "../data/site";

export default function Privacy() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20 md:py-28">
      <Link to="/" className="text-brand font-semibold hover:underline">
        ← Back to Home
      </Link>
      <h1 className="mt-6 text-3xl md:text-4xl font-bold text-ink">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-ink">1. Information We Collect</h2>
          <p className="mt-2">
            When you book an appointment or contact us through this website, we collect the
            information you provide directly: your full name, WhatsApp/phone number, email
            address (if given), reason for visit, and your preferred appointment date and time.
            We do not collect payment details, government ID numbers, or medical records through
            this website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">2. How We Use Your Information</h2>
          <p className="mt-2">We use the information you provide only to:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Confirm and schedule your appointment at {business.name}</li>
            <li>Send you a WhatsApp and/or email confirmation and reminder for your visit</li>
            <li>Respond to enquiries you send us directly</li>
            <li>Contact you if we need to reschedule or confirm details of your visit</li>
          </ul>
          <p className="mt-2">
            We do not sell, rent, or share your personal information with third parties for
            marketing purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">3. Data Storage</h2>
          <p className="mt-2">
            Appointment details you submit are stored securely by our appointment-booking
            system to manage scheduling and send WhatsApp confirmations. We retain booking
            records only as long as necessary for appointment and follow-up purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">4. Cookies</h2>
          <p className="mt-2">
            This website does not use tracking or advertising cookies. The embedded Google Map
            on our Contact page may set its own cookies in accordance with Google's privacy
            policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">5. Your Rights</h2>
          <p className="mt-2">
            You may ask us to correct or delete your appointment information at any time by
            contacting us using the details below.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">6. Contact Us</h2>
          <p className="mt-2">
            If you have questions about this Privacy Policy or your data, contact us at{" "}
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
