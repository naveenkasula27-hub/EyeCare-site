import { Link } from "react-router-dom";
import { Eye, AtSign, Phone, Mail, MapPin } from "lucide-react";
import { business } from "../data/site";

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="max-w-6xl mx-auto px-6 py-14 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-brand text-white">
              <Eye size={18} />
            </span>
            <span className="font-display font-bold text-white">{business.shortName}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{business.description}</p>
          <a
            href={business.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm hover:text-accent transition-colors"
          >
            <AtSign size={16} /> Follow on Instagram
          </a>
        </div>

        <div>
          <p className="font-semibold text-white mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-accent transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white mb-4">Contact</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0" />
              <a href={`tel:${business.phoneTel}`} className="hover:text-accent transition-colors">
                {business.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 shrink-0" />
              <a href={`mailto:${business.email}`} className="hover:text-accent transition-colors">
                {business.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>{business.address.line2}, {business.address.line3}</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white mb-4">Hours</p>
          <ul className="space-y-2 text-sm">
            {business.hours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center text-xs text-white/50">
        <span>
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </span>
        <span className="hidden sm:inline">·</span>
        <span className="flex items-center gap-4">
          <Link to="/privacy" className="hover:text-accent transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-accent transition-colors">
            Terms &amp; Conditions
          </Link>
        </span>
      </div>
    </footer>
  );
}
