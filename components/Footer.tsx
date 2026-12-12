// Footer on every page: brand and contact, then links to every page on the site.
import Link from "next/link";
import Icon from "@/components/Icon";
import { marketServices, serviceHref, setupServices } from "@/data/services";
import { AUDIT_MSG, QUOTE_MSG, SITE, external, wa } from "@/data/site";

const linkClass = "text-[15px] text-onnavy transition-colors hover:text-gold";
const headClass = "mb-4 text-xs font-bold uppercase tracking-[.2em] text-gold";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_.8fr]">
        {/* Brand and contact */}
        <div>
          <Link className="brand" href="/" aria-label="Zain, home">
            <span className="brand-mark" aria-hidden="true">Z</span>
            <span className="brand-name">Zain</span>
          </Link>
          <p className="mt-5 max-w-xs text-[14.5px] text-onnavy">
            Founder of {SITE.company}. Company formation and marketplace management for the UK and USA.
          </p>
          <ul className="mt-6 grid gap-3 text-[15px]">
            <li>
              <a className="inline-flex items-center gap-3 text-ivory transition-colors hover:text-gold" {...external(wa(QUOTE_MSG))}>
                <Icon name="wa" className="size-[18px] text-gold" />
                {SITE.whatsappDisplay}
              </a>
            </li>
            {SITE.linkedin && (
              <li>
                <a className="inline-flex items-center gap-3 text-ivory transition-colors hover:text-gold" {...external(SITE.linkedin)}>
                  <Icon name="in" className="size-[18px] text-gold" />
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
          <a className="btn btn-sm btn-gold mt-7" {...external(wa(AUDIT_MSG))}>
            Get a free account audit<Icon name="arrow" className="ic" />
          </a>
        </div>

        {/* Marketplaces */}
        <nav aria-label="Marketplace services">
          <p className={headClass}>Marketplaces</p>
          <ul className="grid gap-2.5">
            {marketServices.map((s) => (
              <li key={s.slug}>
                <Link className={linkClass} href={serviceHref(s.slug)}>{s.navTitle}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company setup and yearly filings */}
        <nav aria-label="Company setup services">
          <p className={headClass}>Company setup</p>
          <ul className="grid gap-2.5">
            {setupServices.map((s) => (
              <li key={s.slug}>
                <Link className={linkClass} href={serviceHref(s.slug)}>{s.navTitle}</Link>
              </li>
            ))}
            <li><Link className={linkClass} href="/#svc-us-tax">USA Tax Filing</Link></li>
            <li><Link className={linkClass} href="/#svc-uk-accounts">UK Annual Accounts</Link></li>
            <li><Link className={linkClass} href="/#svc-uk-filing">UK Annual Filing</Link></li>
          </ul>
        </nav>

        {/* The home page sections */}
        <nav aria-label="Explore">
          <p className={headClass}>Explore</p>
          <ul className="grid gap-2.5">
            <li><Link className={linkClass} href="/#about">About</Link></li>
            <li><Link className={linkClass} href="/#journey">Journey</Link></li>
            <li><Link className={linkClass} href="/#services">All services</Link></li>
            <li><Link className={linkClass} href="/#cases">Case studies</Link></li>
            <li><Link className={linkClass} href="/#faq">FAQs</Link></li>
            <li><Link className={linkClass} href="/#contact">Contact</Link></li>
          </ul>
        </nav>
      </div>

      <div className="wrap copy">
        <span>&copy; {year} Zain. All rights reserved.</span>
        <span>{SITE.company}</span>
      </div>
    </footer>
  );
}
