import { Link } from "react-router-dom";
import { Eye, Phone } from "lucide-react";
import { business } from "../data/site";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-24">
      <span className="grid place-items-center w-16 h-16 rounded-full bg-brand/10 text-brand mb-6">
        <Eye size={32} />
      </span>
      <h1 className="text-5xl font-bold text-ink">404</h1>
      <p className="mt-3 text-lg text-gray-600 max-w-md">
        We couldn't find that page. It may have moved, or the link might be out of date.
      </p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Link
          to="/"
          className="px-6 py-3 rounded-full bg-accent hover:bg-accent-dark text-white font-semibold transition-colors"
        >
          Back to Home
        </Link>
        <a
          href={`tel:${business.phoneTel}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-brand text-brand font-semibold hover:bg-brand-light transition-colors"
        >
          <Phone size={18} /> Call Us
        </a>
      </div>
    </main>
  );
}
