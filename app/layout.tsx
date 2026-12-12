import type { Metadata, Viewport } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import RevealObserver from "@/components/RevealObserver";
import { QUOTE_MSG, external, wa } from "@/data/site";
import "./globals.css";

// Fonts: Newsreader (headings) and Public Sans (body), served with the site
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});
const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Zain | Founder of Opigrow Advantages | UK & USA company formation and marketplace management",
    template: "%s | Zain, Founder of Opigrow Advantages",
  },
  description:
    "Zain, founder of Opigrow Advantages, sets up US LLCs and UK Ltd companies, keeps their filings on time, and manages stores on Amazon, eBay, Walmart, Shopify, Etsy, TikTok Shop, OnBuy and Fruugo.",
  openGraph: {
    type: "website",
    title: "Zain | Founder of Opigrow Advantages",
    description: "US LLC and UK Ltd formation, yearly filings, and marketplace store management.",
  },
};

export const viewport: Viewport = { themeColor: "#0f1d33" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${newsreader.variable} ${publicSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets the stylesheet know JavaScript is on, so scroll animations only hide content they can show again */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />

        {/* Floating WhatsApp button (bottom-right on every screen size) */}
        <a className="wa-float" aria-label="Chat with Zain on WhatsApp" {...external(wa(QUOTE_MSG))}>
          <Icon name="wa" />
        </a>
        <RevealObserver />
      </body>
    </html>
  );
}
