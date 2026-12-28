import { useEffect, useState } from "react";
import { Phone, Mail, Menu, X, Eye } from "lucide-react";
import { business } from "../data/site";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="hidden md:flex justify-between items-center bg-brand-dark text-white text-sm px-6 py-2">
        <div className="flex items-center gap-6">
          <a href={`tel:${business.phoneTel}`} className="flex items-center gap-2 hover:text-accent transition-colors">
            <Phone size={14} /> {business.phoneDisplay}
          </a>
          <a href={`mailto:${business.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
            <Mail size={14} /> {business.email}
          </a>
        </div>
        <div className="flex items-center gap-2 text-white/80">
          <span>★ {business.rating.value}/5 on Google</span>
          <span className="opacity-50">•</span>
          <span>Mon–Sat, 10 AM–7 PM</span>
          <span className="opacity-50">•</span>
          <span className="text-accent font-semibold">{business.promo}</span>
        </div>
      </div>

      <nav
        className={`flex items-center justify-between px-6 py-3 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur shadow-md" : "bg-white/90 backdrop-blur"
        }`}
      >
        <a href="#home" className="flex items-center gap-2">
          <span className="grid place-items-center w-10 h-10 rounded-full bg-brand text-white">
            <Eye size={20} />
          </span>
          <span className="font-display font-bold text-brand-dark leading-tight text-sm md:text-base">
            Anand Super Speciality
            <br className="hidden md:block" /> Eye Hospital
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-7 font-medium text-ink/80">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-brand transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={business.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full bg-accent hover:bg-accent-dark text-white font-semibold text-sm transition-colors shadow-sm"
          >
            Book Appointment
          </a>
        </div>

        <button
          className="lg:hidden text-brand-dark"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white shadow-lg px-6 py-4">
          <ul className="flex flex-col gap-4 font-medium text-ink/80">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-1">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={business.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 block text-center px-5 py-3 rounded-full bg-accent text-white font-semibold"
          >
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
}
