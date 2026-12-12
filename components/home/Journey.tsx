// NOTE: The client says this text is NOT FINAL.
// When the final version arrives, edit the "chapters" list below.
// Each chapter = label (yr), title and text. "now" and "next" style the last two dots.

type Chapter = { yr: string; title: string; text: string; state?: "now" | "next" };

const chapters: Chapter[] = [
  {
    yr: "Starting out",
    title: "Daraz, Shopify and my first e-commerce business",
    text: "My journey started around 2020–21 with selling on Daraz and building my own Shopify brand. I was excited about starting an online business, but the reality was difficult. Failed courier deliveries, operational mistakes and unreliable payment gateway options made things increasingly frustrating. My experience with Leopards Courier was particularly costly. Riders would sometimes return fake parcels, creating losses and problems I couldn't afford to keep absorbing.",
  },
  {
    yr: "The turning point",
    title: "Why I moved to international markets",
    text: "After struggling with the local e-commerce infrastructure, I decided to look beyond Pakistan. I started exploring international marketplaces, particularly in the UK and USA. It meant learning new business models, customer expectations, fulfilment systems and, most importantly, how different marketplace policies worked. I had to understand seller standards, account health, compliance and the rules that could make or break an online business.",
  },
  {
    yr: "The learning years",
    title: "Understanding how marketplaces actually work",
    text: "I gradually built experience across eBay, Walmart and Etsy. I learned the operational side of e-commerce: product research, listings, pricing, inventory, order processing and customer service. But I also spent time understanding each marketplace's policies, performance requirements and account management systems. I wanted to know how the entire business worked, not just how to list products and wait for orders.",
  },
  {
    yr: "2024–25",
    title: "Looking beyond the crowded marketplaces",
    text: "In 2024 and 2025, I started exploring smaller and less-explored international marketplaces. Instead of concentrating only on platforms where everyone was competing, I wanted to find opportunities elsewhere. OnBuy became an important part of this direction, and I also explored Fruugo. I started developing a deeper understanding of these platforms and the systems needed to operate on them.",
  },
  {
    yr: "The unexpected opportunity",
    title: "The Fiverr client who opened another door",
    text: "A client approached me through Fiverr to help establish an LLC in Wyoming, USA. I handled the project, and he was impressed with my work. After reviewing my portfolio and seeing my broader experience, he recognised that I could contribute beyond the original assignment. The relationship grew, and I started taking on more responsibilities. That project opened another direction for me: helping international entrepreneurs establish and manage their businesses.",
  },
  {
    yr: "The expansion",
    title: "From marketplace operations to international companies",
    text: "As my work expanded, I established my own company in the UK and later one in the USA. My experience was no longer limited to running online stores. I was building business structures and developing services around company formation, marketplace operations and international business administration.",
  },
  {
    yr: "The next step",
    title: "Turning experience into services",
    text: "I started helping other entrepreneurs who wanted to enter international marketplaces but didn't have the knowledge or team to manage everything themselves. The work expanded into eBay, Walmart, OnBuy and Fruugo management, alongside US LLC formation, UK LTD formation and business filing services. The idea was to provide practical support rather than just advice.",
  },
  {
    yr: "Now",
    state: "now",
    title: "Building an international e-commerce and business services operation",
    text: "Today, my focus is on helping businesses operate across borders. Through my businesses, I work on marketplace management, international business formation and ongoing compliance services. I want to build stronger teams in Pakistan that can support businesses in the UK, USA and other international markets.",
  },
  {
    yr: "What's next",
    state: "next",
    title: "Still exploring, still building",
    text: "My focus is to keep expanding into international marketplaces, identify overlooked opportunities and build systems that can handle larger operations. I don't believe growth comes from chasing every opportunity. It comes from understanding the business, knowing the rules and executing consistently.",
  },
];

const lessons = [
  "Don't build a business without understanding the infrastructure behind it.",
  "Learn the policies before scaling on a marketplace.",
  "Don't limit yourself to crowded opportunities. Sometimes the next opportunity is on a platform others haven't explored yet.",
];

export default function Journey() {
  return (
    <section className="sec sec-alt" id="journey">
      <div className="wrap">
        <div className="journey-head rv">
          <span className="kick">The journey</span>
          <h2 className="title">No overnight success, <span className="o">just years of building.</span></h2>
          <p className="lead">
            This is my real story, in my own words. From a difficult start in Pakistan to building
            international e-commerce operations and businesses in the UK and USA.
          </p>
        </div>

        <ol className="timeline">
          {chapters.map((c) => (
            <li className={`tl-item${c.state ? ` ${c.state}` : ""} rv`} key={c.title}>
              <span className="yr">{c.yr}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ol>

        <div className="lessons rv">
          <h3>The three lessons that run everything</h3>
          <ol>
            {lessons.map((l) => <li key={l}>{l}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
