// Case studies: navy cards with tabs that switch the content inside a window frame.
// Case 2's "Sales report" and "Account health" tabs wait for real screenshots from Zain:
// put the image in public/images/ and replace the <Placeholder /> with
// <img src="/images/case-sales.png" alt="Marketplace sales report" />.
import Icon from "@/components/Icon";
import Tabs from "@/components/Tabs";

function Placeholder({ text }: { text: string }) {
  return (
    <div className="placeholder">
      <Icon name="image" />
      <p>{text}</p>
    </div>
  );
}

function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="facts">
      {rows.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
    </dl>
  );
}

export default function Cases() {
  return (
    <section className="sec sec-alt" id="cases">
      <div className="wrap">
        <div className="cases-head rv">
          <span className="kick">Client case studies</span>
          <h2 className="title">Client work, <span className="o">with the proof behind it.</span></h2>
          <p className="lead">Real projects from company formation and marketplace work.</p>
        </div>

        {/* Case 1: from Zain's journey (Wyoming LLC for a Fiverr client) */}
        <article className="case rv">
          <div className="case-text">
            <p className="case-tag"><span className="dot" aria-hidden="true"></span>US company formation for a Fiverr client</p>
            <h3>Wyoming LLC: a one-off formation that became an ongoing partnership</h3>
            <p>
              A client came to me on Fiverr to set up an LLC in Wyoming. After the formation, he reviewed my
              wider marketplace experience and asked me to take on more of his business.
            </p>
          </div>
          <Tabs
            label="Wyoming LLC case study"
            windowTitle="Wyoming LLC project"
            stat={{ n: "Wyoming", t: "LLC formed" }}
            tabs={[
              {
                label: "Overview",
                content: (
                  <Facts rows={[
                    ["Client", "Entrepreneur who found me on Fiverr"],
                    ["Service", "US LLC formation"],
                    ["State", "Wyoming, USA"],
                    ["Then", "Ongoing responsibilities in his business"],
                  ]} />
                ),
              },
              {
                label: "What I did",
                content: (
                  <ol className="steps">
                    <li>Handled the Wyoming LLC formation from start to finish</li>
                    <li>Shared my wider portfolio and marketplace experience</li>
                    <li>Took on more responsibilities as the working relationship grew</li>
                  </ol>
                ),
              },
              {
                label: "Outcome",
                content: (
                  <>
                    <p className="panel-lead">A single formation job turned into an ongoing partnership.</p>
                    <p>It also opened a new direction for my work: helping international entrepreneurs establish and manage their businesses.</p>
                  </>
                ),
              },
            ]}
          />
        </article>

        {/* Case 2: sales figure from Zain's highlights. Add the real report screenshots when Zain sends them. */}
        <article className="case rv">
          <div className="case-text">
            <p className="case-tag"><span className="dot" aria-hidden="true"></span>Marketplace selling and management</p>
            <h3>$300K+ in sales generated through marketplace stores</h3>
            <p>
              Sales built on the operational side of e-commerce: product research, listings, pricing,
              inventory, order processing and customer service, with account health watched throughout.
            </p>
          </div>
          <Tabs
            label="Marketplace sales case study"
            windowTitle="Marketplace sales"
            stat={{ n: "$300K+", t: "Sales generated" }}
            tabs={[
              {
                label: "Overview",
                content: (
                  <Facts rows={[
                    ["Sales", "$300K+ generated"],
                    ["Marketplaces", "eBay, Walmart, Etsy, OnBuy, Fruugo"],
                    ["Work", "Listings, pricing, inventory, orders and customer service"],
                    ["Focus", "Policies and account health before scaling"],
                  ]} />
                ),
              },
              { label: "Sales report", content: <Placeholder text="Sales report screenshot will appear here" /> },
              { label: "Account health", content: <Placeholder text="Account health screenshot will appear here" /> },
            ]}
          />
        </article>
      </div>
    </section>
  );
}
