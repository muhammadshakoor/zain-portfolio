// =========================================================
// CONTACT DETAILS: change these lines and every button on the site updates.
// =========================================================
export const SITE = {
  name: "Zain",
  company: "Opigrow Advantages",
  // WhatsApp number in international format: digits only, no "+", no spaces.
  whatsapp: "923194869688",
  whatsappDisplay: "+92 319 4869688",
  // Full LinkedIn profile address. Leave empty to hide every LinkedIn link.
  linkedin: "https://www.linkedin.com/in/mehar-muhammad-zain/",
  // Optional. Leave empty and the "Send an email" button stays hidden.
  email: "",
};

/** A wa.me link that opens WhatsApp with the message already typed. */
export function wa(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Props for a link that opens in a new tab (WhatsApp, LinkedIn). */
export function external(href: string) {
  return { href, target: "_blank", rel: "noopener" } as const;
}

export const QUOTE_MSG = "Hi Zain, I'd like to get a quote.";
export const AUDIT_MSG = "Hi Zain, I'd like a free marketplace account audit. My store link is: ";
