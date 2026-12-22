import { Section, PageHero, Accordion, CtaBand } from "@/components/Sections";
import { faqGroups } from "@/lib/content";

export const metadata = {
  title: "FAQ - Hotel Bill for Claim in Pune | HotelBill",
  description: "Answers about hotel bills, GST, claims and reimbursement for travellers in Pune.",
  alternates: { canonical: "/faq" },
};

export default function FAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
    ),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title="Frequently Asked Questions" crumb="FAQ" sub="Everything about hotel bills and claims for Pune travellers." />
      {faqGroups.map((g, i) => (
        <Section key={g.t} tone={i % 2 ? "pink" : ""} title={g.t} narrow>
          <Accordion items={g.items} />
        </Section>
      ))}
      <CtaBand title="Still have questions?" text="Call us or send a quick request - we reply fast." btn="Contact Us" href="/contact" />
    </>
  );
}
