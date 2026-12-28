import { services } from "../data/site";
import { img } from "../assets/images";
import Reveal from "./Reveal";
import BookCTA from "./BookCTA";
import BlurImage from "./BlurImage";

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            Our Services
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink">
            Complete Eye Care, Under One Roof
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
            From routine checkups to advanced surgery, every service is backed by
            AIIMS- and LVPEI-trained expertise.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 100}>
                <div className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-gray-100 hover:-translate-y-1">
                  <div className="relative h-40 overflow-hidden">
                    <BlurImage
                      filename={s.image}
                      src={img(s.image)}
                      alt={s.title}
                      className="h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 to-transparent" />
                    <span className="absolute bottom-3 left-4 grid place-items-center w-11 h-11 rounded-xl bg-accent text-white shadow-lg">
                      <Icon size={20} />
                    </span>
                  </div>
                  <div className="p-5 text-left">
                    <h3 className="font-display font-semibold text-lg text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14">
          <BookCTA
            title="Not Sure Which Service You Need?"
            subtitle="Call or WhatsApp us and we'll guide you to the right checkup."
          />
        </Reveal>
      </div>
    </section>
  );
}
