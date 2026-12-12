// Services on the home page, in three groups. Cards with their own page link to it;
// the yearly-filing services (no page yet) open WhatsApp instead.
import Link from "next/link";
import Icon from "@/components/Icon";
import { getService, marketServices, serviceHref } from "@/data/services";
import { external, wa } from "@/data/site";

type Card = { id: string; title: string; text: string; price: string; slug?: string; ask?: string };

function SvcCard({ card }: { card: Card }) {
  return (
    <article className="svc-card" id={card.id}>
      <h4>{card.slug ? <Link className="hover:text-teal" href={serviceHref(card.slug)}>{card.title}</Link> : card.title}</h4>
      <p>{card.text}</p>
      <div className="svc-foot">
        <span className="price">{card.price}</span>
        {card.slug ? (
          <Link className="svc-link" href={serviceHref(card.slug)}>View details<Icon name="arrow" className="ic" /></Link>
        ) : (
          <a className="svc-link" {...external(wa(card.ask ?? ""))}><Icon name="wa" className="ic" />Ask about this</a>
        )}
      </div>
    </article>
  );
}

function fromService(id: string, slug: string, title: string, text: string): Card {
  const s = getService(slug)!;
  return { id, slug, title, text, price: s.price };
}

const usCards: Card[] = [
  fromService("svc-us-llc", "us-llc-formation", "US LLC formation", "Register your LLC in Wyoming, New Mexico or Delaware, with your EIN and the documents you need to start trading."),
  { id: "svc-us-tax", title: "USA tax filing", text: "Yearly US filings for your LLC, prepared and submitted on time so your company stays compliant.", price: "Custom quote", ask: "Hi Zain, I'd like a quote for USA tax filing." },
];

const ukCards: Card[] = [
  fromService("svc-uk-ltd", "uk-ltd-formation", "UK Ltd formation", "Register a private limited company with Companies House and get it ready to trade."),
  { id: "svc-uk-accounts", title: "UK annual accounts", text: "Your company's yearly accounts, prepared and filed.", price: "Custom quote", ask: "Hi Zain, I'd like a quote for UK annual accounts." },
  { id: "svc-uk-filing", title: "UK annual filing", text: "Confirmation statements and the other yearly filings that keep your company in good standing.", price: "Custom quote", ask: "Hi Zain, I'd like a quote for UK annual filing." },
];

const marketCards: Card[] = marketServices.map((s) => ({
  id: `svc-${s.slug}`,
  slug: s.slug,
  title: s.navTitle,
  text: s.navDesc,
  price: s.price,
}));

const groups = [
  { code: "US", title: "United States", text: "Form a US LLC and keep it compliant every year.", cards: usCards },
  { code: "UK", title: "United Kingdom", text: "Register a UK company and stay on top of its yearly accounts and filings.", cards: ukCards },
  { code: "MP", title: "Marketplace management", text: "Day-to-day store operations on the marketplaces your buyers already use. The first account audit is free.", cards: marketCards },
];

export default function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="sec-head rv">
          <div>
            <span className="kick">Services</span>
            <h2 className="title">Everything you need <span className="o">to trade abroad.</span></h2>
          </div>
          <p className="lead">
            Company formation, yearly filings and marketplace management for the UK and USA.
            Most work is priced after a short chat, so the quote fits your business.
          </p>
        </div>

        {groups.map((g) => (
          <div className="svc-group rv" key={g.code}>
            <div className="svc-group-head">
              <span className="code code-lg">{g.code}</span>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
            <div className="svc-grid">
              {g.cards.map((c) => <SvcCard card={c} key={c.id} />)}
            </div>
          </div>
        ))}

        {/* What the pricing words mean */}
        <dl className="price-key rv">
          <div><dt>Fixed</dt><dd>A set price for a standard job, agreed before we start.</dd></div>
          <div><dt>Custom quote</dt><dd>Priced after we talk about what your business needs.</dd></div>
          <div><dt>Profit sharing</dt><dd>Part of the fee comes from the store&apos;s profit. Terms are agreed up front.</dd></div>
        </dl>
      </div>
    </section>
  );
}
