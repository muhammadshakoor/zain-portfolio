import { QUOTE_MSG, SITE, external, wa } from "@/data/site";

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap about-grid">
        <div className="about-text rv">
          <span className="kick">About</span>
          <h2 className="title">From a Daraz shop to <span className="o">clients in the UK and USA.</span></h2>
          <p>
            I started like many sellers in Pakistan: a <strong>Daraz shop and a Shopify brand</strong>, around 2020.
            Failed deliveries and unreliable payment options pushed me to look at the <strong>UK and USA</strong> instead.
          </p>
          <p>
            Since then I&apos;ve sold on <strong>eBay, Walmart, Etsy, OnBuy and Fruugo</strong>, and learned the part most
            sellers skip: the policies, seller standards and account health rules that decide whether a store survives.
          </p>
          <p>
            Today, through <strong>Opigrow Advantages</strong>, I help other entrepreneurs do the same: register the
            company, keep the filings on time, and run the marketplace accounts day to day. Practical support, not just advice.
          </p>
        </div>

        <aside className="profile rv" aria-labelledby="profile-title">
          <h3 id="profile-title" className="profile-head">At a glance</h3>
          <dl>
            <div><dt>Based in</dt><dd>Pakistan</dd></div>
            <div><dt>Works with</dt><dd>Clients in the UK, USA and worldwide</dd></div>
            <div><dt>Role</dt><dd>Founder, Opigrow Advantages</dd></div>
            <div><dt>Marketplaces</dt><dd>Walmart, eBay, OnBuy, Fruugo, Etsy</dd></div>
            <div><dt>Selling since</dt><dd>2020</dd></div>
            <div><dt>Consultation</dt><dd>$20/hr</dd></div>
            <div>
              <dt>Contact</dt>
              <dd><a {...external(wa(QUOTE_MSG))}>WhatsApp {SITE.whatsappDisplay}</a></dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
