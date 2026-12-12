import About from "@/components/home/About";
import Brands from "@/components/home/Brands";
import Cases from "@/components/home/Cases";
import Companies from "@/components/home/Companies";
import Compare from "@/components/home/Compare";
import Contact from "@/components/home/Contact";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import Services from "@/components/home/Services";
import { services } from "@/data/services";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Results band (midnight navy) */}
      <section className="results" aria-label="Key facts">
        <div className="wrap results-grid">
          <div className="result"><p className="n">{services.length + 3}</p><p className="t">Services, from formation to store management</p></div>
          <div className="result"><p className="n">2</p><p className="t">Countries: the United Kingdom and United States</p></div>
          <div className="result"><p className="n">8</p><p className="t">Marketplaces and platforms covered</p></div>
          <div className="result"><p className="n">2020</p><p className="t">Selling online since</p></div>
        </div>
      </section>

      <Companies />
      <About />
      <Journey />
      <Services />
      <Brands />
      <Compare />
      <Cases />
      <Faq />
      <Contact />
    </>
  );
}
