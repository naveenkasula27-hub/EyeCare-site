import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import Services from "../components/Services";
import About from "../components/About";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <Contact />
    </main>
  );
}
