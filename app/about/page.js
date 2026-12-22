import { Section, PageHero, Cards, Checks, Stats, Chips, Accordion, Reviews, CtaBand } from "@/components/Sections";
import { Split } from "@/components/Photos";
import * as C from "@/lib/content";

export const metadata = {
  title: "About HotelBill - Hotel Bill & Claim Support in Pune",
  description: "Learn about HotelBill, a Pune-based service that helps travellers prepare clean hotel bills for company claims.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageHero title="About HotelBill" sub="Pune's friendly helper for hotel bills and travel claims." />

      <Section title="Our Story">
        <Split name="lobby">
        <p className="prose">
          HotelBill started with a simple observation in Pune: business travellers spend hours chasing paperwork
          for a hotel claim that should take minutes. We built a light, easy service that turns your stay details
          into a clean, claim-ready bill and supports you until your reimbursement is done.
        </p>
        </Split>
      </Section>

      <Section tone="pink" title="Mission & Vision">
        <Cards
          cols={2}
          items={[
            { e: "🎯", t: "Our Mission", d: "Make hotel claims simple, quick and stress-free for every traveller in Pune." },
            { e: "🔭", t: "Our Vision", d: "To be the most trusted claim-support name for travellers across India, starting from Pune." },
          ]}
        />
      </Section>

      <Section title="HotelBill in Numbers"><Stats items={C.stats} /></Section>

      <Section tone="pink" title="Our Values"><Cards items={C.values} /></Section>

      <Section title="What We Do"><Cards items={C.services} /></Section>

      <Section tone="pink" title="Why We Focus on Pune" sub="One of India's busiest cities for IT, manufacturing and education.">
        <Cards items={C.hubs} cols={4} />
      </Section>

      <Section title="How We Work"><Cards items={C.process} cols={4} /></Section>

      <Section tone="pink" title="What Makes Us Different"><Cards items={C.different} cols={4} /></Section>

      <Section title="The People Behind HotelBill"><Cards items={C.team} cols={4} /></Section>

      <Section tone="pink" title="Our Quality Checks"><Checks items={C.quality} cols={2} /></Section>

      <Section title="Our Privacy Commitment"><Cards items={C.security} cols={4} /></Section>

      <Section tone="pink" title="Who We Serve"><Cards items={C.audiences} /></Section>

      <Section title="Industries We Work With"><Cards items={C.industries} /></Section>

      <Section tone="pink" title="Service Areas in Pune"><Chips items={C.areas} /></Section>

      <Section title="Built Light and Fast" sub="Technology that works on every phone.">
        <Checks items={C.techPoints} cols={2} />
      </Section>

      <Section tone="pink" title="Our Guarantees"><Cards items={C.guarantees} /></Section>

      <Section title="What Customers Say"><Reviews /></Section>

      <Section tone="pink" title="Quick Questions" narrow><Accordion items={C.aboutFaq} /></Section>

      <CtaBand />
    </>
  );
}
