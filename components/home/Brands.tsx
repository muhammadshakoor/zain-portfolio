// "Popular brands" logo wall: well-known brands that sell in high volume on UK and US marketplaces.
// Logos come from Simple Icons (CC0, https://simpleicons.org) and are drawn in the site's navy.
// These are market examples only: the note under the grid says no affiliation is implied.
// To change the list, edit "brands" below (import the icon from "simple-icons" by its si... name).
import {
  siAdidas, siApple, siBeats, siBosch, siBose, siFitbit, siGarmin, siHp, siJbl, siLenovo,
  siNewbalance, siNike, siPlaystation, siPuma, siSamsung, siSony, siThenorthface, siUnderarmour,
  type SimpleIcon,
} from "simple-icons";
import Icon from "@/components/Icon";
import { external, wa } from "@/data/site";

// box = the logo's own bounds inside the 24x24 icon, so wide wordmarks (Samsung, Sony, Bose) are drawn
// as large as square logos. For a new brand, "0 0 24 24" works; crop it if the logo looks small.
const brands: { icon: SimpleIcon; category: string; box: string }[] = [
  { icon: siApple, category: "Electronics", box: "2.22 0 19.55 24" },
  { icon: siSamsung, category: "Electronics", box: "0 10.17 24 3.67" },
  { icon: siSony, category: "Electronics", box: "0 9.89 24 4.22" },
  { icon: siBose, category: "Audio", box: "0 10.59 24 2.83" },
  { icon: siJbl, category: "Audio", box: "0 5.26 24 13.47" },
  { icon: siBeats, category: "Audio", box: "2.63 0 18.75 24" },
  { icon: siNike, category: "Sportswear", box: "0 7.8 24 8.4" },
  { icon: siAdidas, category: "Sportswear", box: "0 4.47 24 15.07" },
  { icon: siPuma, category: "Sportswear", box: "0 2.75 24 18.5" },
  { icon: siNewbalance, category: "Footwear", box: "0 6.23 24 11.54" },
  { icon: siUnderarmour, category: "Sportswear", box: "0 4.93 24 14.13" },
  { icon: siThenorthface, category: "Outdoor", box: "0 6.36 24 11.28" },
  { icon: siGarmin, category: "Wearables", box: "0 8.75 24 6.51" },
  { icon: siFitbit, category: "Wearables", box: "0 0.04 24 23.92" },
  { icon: siPlaystation, category: "Gaming", box: "0 2.6 24 18.81" },
  { icon: siLenovo, category: "Computers", box: "0 8 24 8.01" },
  { icon: siHp, category: "Computers", box: "0 0 24 24" },
  { icon: siBosch, category: "Tools and home", box: "0 0 24 24" },
];

export default function Brands() {
  return (
    <section className="sec sec-alt" id="brands" aria-labelledby="brands-title">
      <div className="wrap">
        <div className="sec-head rv">
          <div>
            <span className="kick">Popular brands</span>
            <h2 className="title" id="brands-title">
              Brands that sell <span className="o">across the UK and US.</span>
            </h2>
          </div>
          <p className="lead">
            Big names that sell in high volume on Amazon, eBay and Walmart. Most need brand approval and
            genuine supplier invoices before a marketplace lets you list them. I can help you check what&apos;s needed.
          </p>
        </div>

        <ul className="grid grid-cols-3 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
          {brands.map(({ icon, category, box }) => (
            <li
              key={icon.slug}
              className="rv group flex flex-col items-center justify-center gap-3 rounded-card border border-line bg-white px-3 py-6 text-center shadow-card transition-colors hover:border-goldline sm:py-7"
            >
              <svg
                role="img"
                aria-label={icon.title}
                viewBox={box}
                className="h-9 w-full max-w-[84px] fill-navy transition-colors group-hover:fill-teal sm:h-10 sm:max-w-[108px]"
              >
                <path d={icon.path} />
              </svg>
              <span>
                <span className="block text-[14.5px] font-semibold leading-tight text-navy">{icon.title}</span>
                <span className="mt-1 block text-[11px] font-bold uppercase tracking-[.12em] text-golddeep">{category}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="rv mt-8 flex flex-col gap-5 rounded-card border border-goldline bg-goldpale px-6 py-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-[14.5px] text-[#6b5019]">
            Brand names and logos belong to their owners. They&apos;re shown as examples of popular marketplace
            brands, not as clients, partners or endorsements.
          </p>
          <a
            className="svc-link shrink-0"
            {...external(wa("Hi Zain, I'd like to know what I need to sell a popular brand on Amazon, eBay or Walmart."))}
          >
            <Icon name="wa" className="ic" />Ask about selling a brand
          </a>
        </div>
      </div>
    </section>
  );
}
