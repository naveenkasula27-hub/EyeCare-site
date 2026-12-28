import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "../data/site";
import { img } from "../assets/images";
import Reveal from "./Reveal";
import BookCTA from "./BookCTA";
import BlurImage from "./BlurImage";

export default function Gallery() {
  const [active, setActive] = useState(null);

  const close = () => setActive(null);
  const next = () => setActive((i) => (i + 1) % galleryImages.length);
  const prev = () => setActive((i) => (i - 1 + galleryImages.length) % galleryImages.length);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center max-w-xl mx-auto">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            Gallery
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink">Inside Our Hospital</h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((file, i) => (
            <Reveal key={file} delay={(i % 4) * 80}>
              <button
                onClick={() => setActive(i)}
                className="group block w-full aspect-square rounded-xl overflow-hidden shadow-sm"
              >
                <BlurImage
                  filename={file}
                  src={img(file)}
                  alt="Anand Super Speciality Eye Hospital facility"
                  className="h-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-110"
                />
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <BookCTA
            title="Like What You See?"
            subtitle="Book a visit and experience it in person."
          />
        </Reveal>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center px-4"
          onClick={close}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white"
            onClick={close}
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <button
            className="absolute left-4 md:left-10 text-white/80 hover:text-white"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={40} />
          </button>
          <img
            src={img(galleryImages[active])}
            alt="Anand Super Speciality Eye Hospital facility, enlarged"
            className="max-h-[85vh] max-w-[90vw] rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 md:right-10 text-white/80 hover:text-white"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </section>
  );
}
