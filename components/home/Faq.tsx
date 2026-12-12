// FAQs on the home page, in three groups. Each service page has its own FAQs in data/services.ts.
import FaqList, { FaqSchema, type Faq } from "@/components/FaqList";
import Icon from "@/components/Icon";
import { serviceHref } from "@/data/services";
import { AUDIT_MSG, external, wa } from "@/data/site";

const groups: { title: string; faqs: Faq[] }[] = [
  {
    title: "Working together",
    faqs: [
      {
        q: "Do I need to live in the UK or USA to work with you?",
        a: "No. Most of my clients live outside the UK and USA. Everything is done online: documents are shared digitally and we talk on WhatsApp.",
      },
      {
        q: "How does it work once I get in touch?",
        a: "Send me a WhatsApp message with what you need and where you're based. I reply with the next steps and a quote, and work starts only after we've agreed the price.",
      },
      {
        q: "How much do your services cost?",
        a: "Standard jobs like company formation have a fixed price. Other work is a custom quote, and marketplace management can be profit sharing. The price is always agreed before work starts. A consultation is $20 per hour.",
      },
      {
        q: "What is the free account audit?",
        a: "If you already sell on a marketplace, send me your store link. I'll review your listings, ads and account health and reply with what I'd fix first. There's no obligation to hire me afterwards.",
      },
    ],
  },
  {
    title: "Company setup",
    faqs: [
      {
        q: "Should I form a US LLC or a UK Ltd?",
        a: "It depends on where your customers are and which marketplaces and payment platforms you'll use. Tell me your plans and I'll suggest the right one.",
        link: { href: serviceHref("us-llc-formation"), label: "Read about US LLC formation" },
      },
      {
        q: "Do you help after the company is formed?",
        a: "Yes. I handle the yearly work too: USA tax filing for LLCs, and UK annual accounts and filings, so the company stays in good standing.",
      },
      {
        q: "Can you guarantee a bank or Stripe account?",
        a: "No one honestly can, because banks and payment platforms make their own decisions. I help you prepare a strong application and suggest options that accept founders from outside the country.",
      },
    ],
  },
  {
    title: "Marketplaces",
    faqs: [
      {
        q: "Which marketplaces do you work with?",
        a: "Amazon, eBay, Walmart, Etsy, TikTok Shop, OnBuy and Fruugo, as well as Shopify stores.",
        link: { href: "/#services", label: "See all services" },
      },
      {
        q: "Do I keep ownership of my store?",
        a: "Yes. Your accounts and brand stay in your name. Where the marketplace allows it, you add me as a user with only the permissions the work needs.",
      },
      {
        q: "Can you help with a suspended account?",
        a: "Yes. I read the marketplace's notice, find the cause and help you write a clear appeal. The marketplace makes the final decision, so no one can promise reinstatement.",
        link: { href: serviceHref("amazon-suspension-appeals"), label: "Read about suspension appeals" },
      },
      {
        q: "How soon will I see results?",
        a: "Fixes to listings and ads can show within weeks, while steady growth usually takes a few months. After the audit, I'll tell you honestly what to expect for your store.",
      },
    ],
  },
];

export default function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rv">
            <span className="kick">FAQs</span>
            <h2 className="title">Questions people ask <span className="o">before they start.</span></h2>
            <p className="lead">Short answers about working with me, company setup and marketplace management.</p>
          </div>
          <div className="rv mt-8 rounded-card bg-navy p-7 text-ivory shadow-card">
            <p className="font-serif text-[24px] leading-tight">Still have a question?</p>
            <p className="mt-2 text-[15.5px] text-onnavy">Ask on WhatsApp, or send your store link for a free account audit.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="btn btn-sm" {...external(wa("Hi Zain, I have a question."))}>
                <Icon name="wa" className="ic" />Ask on WhatsApp
              </a>
              <a className="btn btn-sm btn-gold" {...external(wa(AUDIT_MSG))}>
                Free audit<Icon name="arrow" className="ic" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-10">
          {groups.map((g) => (
            <div className="rv" key={g.title}>
              <h3 className="mb-4 font-sans text-xs font-bold uppercase tracking-[.2em] text-golddeep">{g.title}</h3>
              <FaqList faqs={g.faqs} schema={false} />
            </div>
          ))}
        </div>
      </div>
      <FaqSchema faqs={groups.flatMap((g) => g.faqs)} />
    </section>
  );
}
