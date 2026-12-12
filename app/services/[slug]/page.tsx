// One page per service: /services/<slug>/
// The words come from data/services.ts; this file is the layout they share.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FaqList from "@/components/FaqList";
import Icon from "@/components/Icon";
import { getService, serviceHref, services, type Service } from "@/data/services";
import { external, wa } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

// Build every service page ahead of time; any other /services/... address is a 404
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.pageTitle,
    description: s.metaDesc,
    openGraph: { title: `${s.pageTitle} | Zain, Founder of Opigrow Advantages`, description: s.metaDesc },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const ask = wa(`Hi Zain, I have a question about ${s.navTitle}.`);

  return (
    <>
      <PageHero s={s} ask={ask} />
      <WhoFor s={s} />
      <Included s={s} />
      <Steps s={s} />
      <PricingAndFaq s={s} ask={ask} />
      <Related s={s} />
      <AuditBand s={s} ask={ask} />
    </>
  );
}

/* ---------- Header of the page: intro on the left, navy summary card on the right ---------- */
function PageHero({ s, ask }: { s: Service; ask: string }) {
  const groupName = s.group === "setup" ? "Company setup" : "Marketplaces";
  return (
    <section className="overflow-hidden bg-linear-to-b from-ivory2 to-ivory pt-10 pb-20 md:pt-12 md:pb-28">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-10 text-[14.5px] text-grey2">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li><Link className="hover:text-teal" href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link className="hover:text-teal" href="/#services">{groupName}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-navy">{s.navTitle}</li>
          </ol>
        </nav>

        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-goldline bg-goldpale px-4 py-1.5 text-sm font-semibold text-golddeep">
              <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
              {s.tag}
            </p>
            <h1 className="mt-6 text-[clamp(40px,5.4vw,66px)] leading-[1.04] tracking-[-.02em]">
              {s.h1[0]} <span className="o">{s.h1[1]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-body">{s.lead}</p>
            <div className="cta-row mt-9">
              <a className="btn" {...external(wa(s.cta.wa))}>
                {s.cta.label}<Icon name="arrow" className="ic" />
              </a>
              <a className="btn btn-line" {...external(ask)}>
                <Icon name="wa" className="ic" />Ask on WhatsApp
              </a>
            </div>
            <p className="mt-5 text-[14.5px] text-grey2">
              <span className="font-semibold text-navy2">Pricing: {s.price}.</span> {s.priceNote}
            </p>
          </div>

          <aside className="relative overflow-hidden rounded-3xl bg-navy p-8 text-ivory shadow-[0_30px_60px_rgba(15,29,51,.22)] md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(560px_circle_at_100%_0%,rgba(46,118,114,.45),transparent_62%)]"
            />
            <div className="relative">
              <p className="text-[15px] text-onnavy">{s.card.title}</p>
              {s.card.type === "steps" ? (
                <ol className="mt-6 grid gap-5">
                  {s.card.items.map((item, i) => {
                    const last = i === s.card.items.length - 1;
                    return (
                      <li key={item} className="flex items-center gap-4">
                        <span
                          className={`grid size-10 shrink-0 place-items-center rounded-full font-serif text-lg font-semibold ${
                            last ? "bg-gold text-navy" : "border border-navysoft bg-white/5 text-ivory"
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span className="text-[17px] leading-snug">{item}</span>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <ul className="mt-6 grid gap-4">
                  {s.card.items.map((item) => (
                    <li key={item} className="flex items-start gap-3.5 text-[16.5px] leading-snug">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold text-navy">
                        <Icon name="check" className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-8 flex flex-wrap gap-2 border-t border-navysoft pt-6">
                {s.card.chips.map((chip) => (
                  <li key={chip} className="rounded-lg border border-navysoft bg-white/5 px-3 py-1.5 text-sm text-ivory">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ---------- Small reusable heading: [ LABEL ] + title ---------- */
function Heading({ kick, title, center }: { kick: string; title: string; center?: boolean }) {
  return (
    <div className={`rv mb-12 ${center ? "mx-auto text-center [&_.title]:mx-auto" : ""}`}>
      <span className="kick">{kick}</span>
      <h2 className="title">{title}</h2>
    </div>
  );
}

/* ---------- Who it's for: three cards ---------- */
function WhoFor({ s }: { s: Service }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Heading kick="Who it's for" title={s.whoTitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {s.who.map((w, i) => (
            <div key={w.t} className="rv rounded-card border border-line bg-white p-7 shadow-card">
              <p className="font-serif text-[28px] font-semibold leading-none text-gold">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 text-[23px] font-semibold leading-tight">{w.t}</h3>
              <p className="mt-2.5 text-[15.5px] text-body">{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- What's included: six cards ---------- */
function Included({ s }: { s: Service }) {
  return (
    <section className="sec sec-alt">
      <div className="wrap">
        <Heading kick="What's included" title={s.includedTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.included.map((item) => (
            <div
              key={item.t}
              className="rv rounded-card border border-line bg-white p-7 shadow-card transition-colors hover:border-goldline"
            >
              <span className="grid size-11 place-items-center rounded-[10px] bg-tealpale text-teal">
                <Icon name="check" className="size-5" />
              </span>
              <h3 className="mt-5 text-[21px] font-semibold leading-tight">{item.t}</h3>
              <p className="mt-2 text-[15.5px] text-body">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works: four numbered steps ---------- */
function Steps({ s }: { s: Service }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Heading kick="How it works" title={s.stepsTitle} />
        <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* The line joining the numbers on wide screens */}
          <span aria-hidden="true" className="absolute top-6 right-[calc(25%-3rem)] left-6 hidden h-0.5 bg-linear-to-r from-teal to-goldline lg:block" />
          {s.steps.map((step, i) => (
            <li key={step.t} className="rv relative">
              <span className="relative grid size-12 place-items-center rounded-full border-4 border-ivory bg-navy font-serif text-xl font-semibold text-gold shadow-[0_0_0_1px_var(--line)]">
                {i + 1}
              </span>
              <h3 className="mt-5 text-[22px] font-semibold leading-tight">{step.t}</h3>
              <p className="mt-2 text-[15.5px] text-body">{step.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Pricing card and frequently asked questions ---------- */
function PricingAndFaq({ s, ask }: { s: Service; ask: string }) {
  return (
    <section className="sec sec-alt">
      <div className="wrap grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div>
          <Heading kick="Questions" title="Good to know before you start." />
          <div className="rv rounded-card border border-line border-l-4 border-l-gold bg-white p-7 shadow-card">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-golddeep">Pricing</p>
            <p className="mt-2 font-serif text-[28px] font-semibold leading-tight text-navy">{s.price}</p>
            <p className="mt-2 text-[15.5px] text-body">{s.priceNote}</p>
            <a className="svc-link mt-5" {...external(ask)}>
              <Icon name="wa" className="ic" />Ask me a question
            </a>
          </div>
        </div>

        <div className="rv">
          <FaqList faqs={s.faqs} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Related services ---------- */
function Related({ s }: { s: Service }) {
  const related = s.related.map((slug) => getService(slug)).filter((r): r is Service => Boolean(r));
  return (
    <section className="sec">
      <div className="wrap">
        <Heading kick="Related services" title="Often taken together." />
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={serviceHref(r.slug)}
              className="rv group flex flex-col rounded-card border border-line bg-white p-7 shadow-card transition-colors hover:border-goldline"
            >
              <span className="grid size-11 place-items-center rounded-[10px] bg-tealpale text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                <Icon name={r.icon} className="size-[21px]" />
              </span>
              <span className="mt-5 font-serif text-[22px] font-semibold leading-tight text-navy">{r.navTitle}</span>
              <span className="mt-2 text-[15.5px] text-body">{r.navDesc}</span>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[14.5px] font-semibold text-teal">
                View details<Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Navy band at the end: the free audit (or free quote) offer ---------- */
function AuditBand({ s, ask }: { s: Service; ask: string }) {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-ivory md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(640px_circle_at_85%_80%,rgba(201,162,79,.14),transparent_60%),radial-gradient(520px_circle_at_8%_0%,rgba(46,118,114,.28),transparent_60%)]"
      />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <span className="pill">Free</span>
          <h2 className="mt-5 text-[clamp(32px,4.4vw,52px)] text-ivory">{s.auditTitle}</h2>
          <p className="mt-4 max-w-xl text-lg text-onnavy">{s.auditText}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <a className="btn btn-gold" {...external(wa(s.cta.wa))}>
            {s.cta.label}<Icon name="arrow" className="ic" />
          </a>
          <a className="btn btn-line-light" {...external(ask)}>
            <Icon name="wa" className="ic" />Ask a question
          </a>
        </div>
      </div>
    </section>
  );
}
