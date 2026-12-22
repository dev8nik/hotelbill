import Link from "next/link";
import { Section, PageHero, Accordion, CtaBand } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { faqGroups } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "FAQ: Hotel Bill Copies, Fees, Proof and Corrections",
  description: "Answers on how we get hotel bill copies, what proof you need, our consultancy fee, corrections, old stays and online bookings.",
  path: "/faq",
});

export default function FAQ() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqGroups.flatMap((g) => g.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))),
        }}
      />
      <PageHero title="Frequently asked questions" sub="How our service works, what we need from you and what we cannot do." trail={[{ name: "FAQ", path: "/faq" }]} />
      {faqGroups.map((g, i) => (
        <Section key={g.t} tone={i % 2 ? "pink" : ""} title={g.t} narrow><Accordion items={g.items} /></Section>
      ))}
      <p className="center-link"><Link href="/about">Read about how we work →</Link></p>
      <br />
      <CtaBand title="Still have a question?" text="Call, WhatsApp or send us your details." />
    </>
  );
}
