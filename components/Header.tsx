"use client";

// Site header with the "Company setup" and "Marketplaces" dropdown menus.
// Desktop: a menu opens on hover (see .dd:hover in globals.css) or on click.
// Phones and small laptops: the ☰ button opens the menu and the dropdowns open in place.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { marketServices, serviceHref, setupServices } from "@/data/services";
import { AUDIT_MSG, QUOTE_MSG, external, wa } from "@/data/site";

type MenuId = "setup" | "market";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDd, setOpenDd] = useState<MenuId | null>(null);
  // After choosing a page from a dropdown, keep it closed even though the mouse is still over it
  const [noHover, setNoHover] = useState(false);
  const pathname = usePathname();

  function closeAll() {
    setMenuOpen(false);
    setOpenDd(null);
  }

  // Close everything after moving to another page
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    closeAll();
  }

  // Escape closes the menus; a click outside a dropdown closes it
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeAll();
    }
    function onClick(event: MouseEvent) {
      if (!(event.target as Element).closest(".dd")) setOpenDd(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Choosing any link inside the menu closes it
  function onNavClick(event: React.MouseEvent) {
    const link = (event.target as Element).closest("a");
    if (!link) return;
    if (link.closest(".dd-panel")) setNoHover(true);
    closeAll();
  }

  function ddProps(id: MenuId) {
    const open = openDd === id;
    return {
      li: { className: `dd${open ? " open" : ""}` },
      button: {
        className: "dd-btn",
        type: "button" as const,
        "aria-expanded": open,
        "aria-controls": `dd-${id}`,
        onClick: () => {
          setNoHover(false);
          setOpenDd(open ? null : id);
        },
      },
    };
  }

  const setup = ddProps("setup");
  const market = ddProps("market");

  return (
    <header className={`site-header${noHover ? " no-hover" : ""}`} onMouseLeave={() => setNoHover(false)}>
      <div className="wrap nav">
        <Link className="brand" href="/" aria-label="Zain, home">
          <span className="brand-mark" aria-hidden="true">Z</span>
          <span className="brand-name">Zain</span>
        </Link>

        <nav id="mainnav" className={menuOpen ? "open" : undefined} aria-label="Main" onClick={onNavClick}>
          <ul className="nav-list">
            <li><Link href="/#about">About</Link></li>
            <li><Link href="/#journey">Journey</Link></li>

            {/* Company setup: two services, each with its own page */}
            <li {...setup.li}>
              <button {...setup.button}>
                Company setup<Icon name="chev" className="chev" />
              </button>
              <div className="dd-panel" id="dd-setup">
                <div className="dd-main">
                  <p className="dd-label">Register a company abroad</p>
                  {setupServices.map((s) => (
                    <Link className="dd-item" href={serviceHref(s.slug)} key={s.slug}>
                      <span className="dd-ic"><Icon name={s.icon} /></span>
                      <span>
                        <span className="dd-title">{s.navTitle}</span>
                        <span className="dd-desc">{s.navDesc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="dd-aside">
                  <span className="pill">Not sure?</span>
                  <p className="dd-aside-title">US LLC or UK Ltd?</p>
                  <p>Tell me where you live and where you want to sell, and I&apos;ll suggest the right setup.</p>
                  <a className="btn btn-sm" {...external(wa("Hi Zain, I'm not sure whether I need a US LLC or a UK Ltd. Can you help me choose?"))}>
                    <Icon name="wa" className="ic" />Ask on WhatsApp
                  </a>
                </div>
              </div>
            </li>

            {/* Marketplaces: free audit offer on the left, services in two columns */}
            <li {...market.li}>
              <button {...market.button}>
                Marketplaces<Icon name="chev" className="chev" />
              </button>
              <div className="dd-panel dd-wide" id="dd-market">
                <div className="dd-aside">
                  <span className="pill">Free</span>
                  <p className="dd-aside-title">Free marketplace account audit</p>
                  <p>
                    Send me your Amazon, eBay, Walmart, Shopify, Etsy or TikTok Shop store. I&apos;ll review
                    listings, ads and account health and reply on WhatsApp.
                  </p>
                  <a className="btn btn-sm btn-gold" {...external(wa(AUDIT_MSG))}>
                    Get my free audit<Icon name="arrow" className="ic" />
                  </a>
                </div>
                <div className="dd-main">
                  <p className="dd-label">Marketplace management</p>
                  <div className="dd-cols">
                    {marketServices.map((s) => (
                      <Link className="dd-item" href={serviceHref(s.slug)} key={s.slug}>
                        <span className="dd-ic"><Icon name={s.icon} /></span>
                        <span>
                          <span className="dd-title">{s.navTitle}</span>
                          <span className="dd-desc">{s.navDesc}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="dd-foot">
                    <span className="dd-foot-label">For sellers in</span>
                    <span>United Kingdom</span>
                    <span>United States</span>
                    <span>Pakistan</span>
                    <Link className="dd-all" href="/#services">
                      All services<Icon name="arrow" />
                    </Link>
                  </div>
                </div>
              </div>
            </li>

            <li><Link href="/#cases">Case studies</Link></li>
            <li><Link href="/#faq">FAQs</Link></li>
            <li><Link href="/#contact">Contact</Link></li>
          </ul>
          <a className="nav-quote" {...external(wa(QUOTE_MSG))}>Get a quote on WhatsApp</a>
        </nav>

        <a className="btn btn-sm nav-cta" {...external(wa(QUOTE_MSG))}>
          <Icon name="wa" className="ic" />Get a quote
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mainnav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
