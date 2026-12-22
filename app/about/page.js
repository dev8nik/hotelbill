import Link from "next/link";
import { Section, PageHero, Cards, CtaBand } from "@/components/Sections";
import { Split } from "@/components/Photos";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us: Hotel Bill and Claim Consultants in India",
  description: "We are a consultancy in Pimpri-Chinchwad that helps guests get hotel bill copies from hotels and understand their company claim process.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <PageHero title={`About ${SITE.name}`} sub="We help hotel guests get the right bill and understand their company's claim process." trail={[{ name: "About", path: "/about" }]} />
      <Section title="Who we are">
        <Split name="lobby">
          <p className="prose">
            We are a consultancy based in Chikhali, Pimpri-Chinchwad. We have tie-ups with hotels across India. When a
            guest loses a bill or needs a duplicate, we contact the hotel and ask for a copy from its records.
          </p>
          <p className="prose">
            We also explain how hotel claims work, check papers and help people write to their company. If you have a trip
            coming up, we can help you book a hotel too.
          </p>
        </Split>
      </Section>
      <Section tone="pink" title="How we work">
        <Cards
          items={[
            { t: "The hotel issues the bill", d: "We follow up for you. We do not make a bill in a hotel's name." },
            { t: "Real stays, real amounts", d: "We ask for proof of booking or payment. If the hotel cannot confirm the stay, we stop." },
            { t: "A clear consultancy fee", d: "We tell you our fee before we start. It is separate from your hotel bill." },
          ]}
        />
      </Section>
      <Section title="What we cannot do" narrow>
        <p className="prose">
          We cannot give a bill for a stay that did not happen, raise an amount or change dates. We also cannot promise
          that a hotel will find an old record or that your company will approve a claim. If you are not sure whether we can help, <Link href="/contact">ask us</Link>.
        </p>
      </Section>
      <CtaBand />
    </>
  );
}
