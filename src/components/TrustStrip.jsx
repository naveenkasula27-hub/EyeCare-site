import { business } from "../data/site";
import Reveal from "./Reveal";

export default function TrustStrip() {
  return (
    <section className="bg-brand">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {business.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <p className="text-2xl md:text-3xl font-display font-bold text-white">{s.value}</p>
            <p className="text-xs md:text-sm text-white/70 mt-1">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
