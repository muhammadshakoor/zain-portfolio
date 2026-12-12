import Icon from "@/components/Icon";
import { QUOTE_MSG, SITE, external, wa } from "@/data/site";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-text">
          <h2>Tell me what you&apos;re setting up.</h2>
          <p>
            Send a WhatsApp message with the service you need and the country you&apos;re in.
            I&apos;ll reply with the next steps and a quote.
          </p>
          <div className="cta-row">
            <a className="btn btn-gold" {...external(wa(QUOTE_MSG))}>
              <Icon name="wa" className="ic" />Message on WhatsApp
            </a>
            {SITE.email && <a className="btn btn-line-light" href={`mailto:${SITE.email}`}>Send an email</a>}
          </div>
        </div>

        <ul className="contact-list">
          <li>
            <a className="contact-row" {...external(wa(QUOTE_MSG))}>
              <span className="contact-icon"><Icon name="wa" /></span>
              <span><span className="contact-label">WhatsApp</span><span className="contact-value">{SITE.whatsappDisplay}</span></span>
            </a>
          </li>
          {SITE.linkedin && (
            <li>
              <a className="contact-row" {...external(SITE.linkedin)}>
                <span className="contact-icon"><Icon name="in" /></span>
                <span><span className="contact-label">LinkedIn</span><span className="contact-value">Connect with Zain</span></span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
