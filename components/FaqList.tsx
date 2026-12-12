// Question-and-answer list that opens one answer at a time (uses <details>, so it works without JavaScript).
// Also writes FAQ structured data, which helps Google show the questions in search results.
import Link from "next/link";
import Icon from "@/components/Icon";

export type Faq = { q: string; a: string; link?: { href: string; label: string } };

/** FAQ structured data for search engines. Use once per page. */
export function FaqSchema({ faqs }: { faqs: Faq[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function FaqList({ faqs, schema = true }: { faqs: Faq[]; schema?: boolean }) {
  return (
    <div className="grid content-start gap-3">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-card border border-line bg-white shadow-card open:border-goldline">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-serif text-[20px] font-semibold leading-snug text-navy [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-tealpale text-teal transition-transform group-open:rotate-45">
              <Icon name="plus" className="size-4" />
            </span>
          </summary>
          <div className="px-6 pb-6 text-[16px] text-body">
            <p>{f.a}</p>
            {f.link && (
              <Link className="svc-link mt-3" href={f.link.href}>
                {f.link.label}<Icon name="arrow" className="ic" />
              </Link>
            )}
          </div>
        </details>
      ))}
      {schema && <FaqSchema faqs={faqs} />}
    </div>
  );
}
