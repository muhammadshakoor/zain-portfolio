// "Companies I've worked with": a row of cards that scrolls in a loop.
// The list comes from the client. To add a company, add a line below.
// "type" is optional: add a small label under the name, e.g. type: "Client · USA".
// To show a logo instead of the letter tile, put the file in public/images/logos/
// and set logo: "/images/logos/name.png".

type Company = { mark: string; name: string; type?: string; logo?: string };

const companies: Company[] = [
  { mark: "D", name: "Dollar Hub LLC" },
  { mark: "G", name: "Gotical" },
  { mark: "E", name: "Epologix" },
  { mark: "P", name: "Perpologix" },
  { mark: "A", name: "Ank sports LLC" },
  { mark: "P", name: "Puffersoft" },
];

function Card({ c, copy }: { c: Company; copy?: boolean }) {
  return (
    <li className={`co${copy ? " co-copy" : ""}`} aria-hidden={copy || undefined}>
      {c.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="co-logo" src={c.logo} alt="" width={44} height={44} />
      ) : (
        <span className="co-mark" aria-hidden="true">{c.mark}</span>
      )}
      <span>
        <span className="co-name">{c.name}</span>
        {c.type && <span className="co-type">{c.type}</span>}
      </span>
    </li>
  );
}

// One copy of the list: the cards three times, so the row is wider than any screen.
// Only the first set is read by screen readers; the repeats are hidden from them.
const REPEATS = 3;
function List({ copy }: { copy?: boolean }) {
  return (
    <ul className={`co-list${copy ? " co-copy" : ""}`} aria-hidden={copy || undefined}>
      {Array.from({ length: REPEATS }, (_, r) =>
        companies.map((c) => <Card c={c} copy={copy || r > 0} key={`${r}-${c.name}`} />),
      )}
    </ul>
  );
}

export default function Companies() {
  return (
    <section className="sec sec-alt companies" id="companies" aria-labelledby="companies-title">
      <div className="wrap">
        <div className="sec-head rv">
          <div>
            <span className="kick">Companies I&apos;ve worked with</span>
            <h2 className="title" id="companies-title">
              Businesses that trusted me <span className="o">with their work.</span>
            </h2>
          </div>
          <p className="lead">
            Companies I&apos;ve supported with company setup, marketplace management and day-to-day operations.
          </p>
        </div>
      </div>

      <div className="marquee rv">
        <div className="marquee-track">
          <List />
          <List copy />
        </div>
      </div>
    </section>
  );
}
