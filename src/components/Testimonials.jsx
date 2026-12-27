import { Quote, Star } from "lucide-react";
import { testimonials, business } from "../data/site";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-brand-light">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center max-w-xl mx-auto">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink">
            What Our Patients Say
          </h2>
          <div className="mt-3 flex justify-center items-center gap-1 text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} className="fill-accent" />
            ))}
            <span className="ml-2 text-sm text-gray-500">
              {business.rating.value}/5 · {business.rating.count}+ Google Reviews
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="bg-white rounded-2xl shadow-sm p-6 h-full flex flex-col">
                <Quote className="text-brand/30" size={28} />
                <p className="mt-3 text-gray-600 text-sm leading-relaxed grow">{t.quote}</p>
                <p className="mt-4 font-semibold text-ink text-sm">{t.name}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
