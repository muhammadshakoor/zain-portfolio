import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { QUOTE_MSG, external, wa } from "@/data/site";

// The highlight tags under the intro (from the client)
const badges: [string, string][] = [
  ["Compliance", "Knowledge"],
  ["100%", "Job Success"],
  ["$300K+", "Sales Generated"],
  ["AI", "Solutions"],
  ["$20/hr", "Consultation"],
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <span className="kick">Founder of Opigrow Advantages</span>
          <h1>Hi, I&apos;m <span className="o">Zain.</span></h1>
          <p className="role">I help entrepreneurs <b>set up abroad and sell abroad.</b></p>
          <p className="sub">
            UK Ltd and US LLC formation, yearly accounts and tax filings, and day-to-day management
            of marketplace stores on Amazon, eBay, Walmart and more, all from one point of contact.
          </p>
          <ul className="badges" aria-label="Highlights">
            {badges.map(([b, rest]) => (
              <li className="badge" key={b}><b>{b}</b> {rest}</li>
            ))}
          </ul>
          <div className="cta-row">
            <a className="btn" {...external(wa(QUOTE_MSG))}>
              <Icon name="wa" className="ic" />Get a quote on WhatsApp
            </a>
            <Link className="btn btn-line" href="/#services">View services</Link>
          </div>
        </div>

        <figure className="hero-photo">
          <Image
            className="main"
            src="/images/zain.jpg"
            width={768}
            height={1024}
            alt="Zain, founder of Opigrow Advantages"
            preload
          />
          <figcaption className="cap">Zain, Founder of Opigrow Advantages</figcaption>
          <div className="photo-card">
            <p className="n">Set up abroad. Sell abroad.</p>
            <p className="t">UK and US companies, yearly filings and marketplace stores</p>
          </div>
        </figure>
      </div>
    </section>
  );
}
