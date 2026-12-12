import Icon from "@/components/Icon";

const alone = [
  "One agent for the company, another for filings, someone else for the store",
  "UK and US rules learned by trial and error",
  "Marketplace policies discovered only after an account gets flagged",
  "Yearly filing deadlines tracked on your own",
  "Nobody looking at the whole business",
];

const withUs = [
  "Company formation, yearly filings and marketplace management in one place",
  "One point of contact on WhatsApp who knows your business",
  "Policies and account health checked before you scale",
  "Pricing agreed before any work starts: fixed, custom quote or profit sharing",
  "Hands-on with Walmart, eBay, OnBuy and Fruugo",
];

export default function Compare() {
  return (
    <section className="compare" id="why">
      <div className="wrap">
        <div className="compare-head rv">
          <h2>Selling abroad rarely fails on the product. <br />It fails on the setup and the rules.</h2>
          <p>One partner for your company, filings and stores, instead of several people to manage.</p>
        </div>

        <div className="compare-grid">
          <div className="cmp cmp-old rv">
            <h3>Piecing it together yourself</h3>
            <ul>
              {alone.map((t) => <li key={t}><Icon name="x" />{t}</li>)}
            </ul>
          </div>
          <div className="cmp cmp-new rv">
            <h3>With Opigrow Advantages</h3>
            <ul>
              {withUs.map((t) => <li key={t}><Icon name="check" />{t}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
