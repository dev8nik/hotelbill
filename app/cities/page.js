import { Section, PageHero, Cards, CtaBand } from "@/components/Sections";
import { cities, cityPath } from "@/lib/cities";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cities We Cover for Hotel Bill Help in India",
  description: "Find hotel bill help for your city: Pune, Bangalore, Mumbai, Delhi, Chennai, Kolkata, Hyderabad, Kochi and more. See local areas and GST codes.",
  path: "/cities",
});

export default function Cities() {
  return (
    <>
      <PageHero title="Hotel bill help by city" sub="Choose the city where your hotel is, not the city where you live or work." trail={[{ name: "Cities", path: "/cities" }]} />
      <Section title="Choose your city">
        <Cards items={cities.map((c) => ({ t: c.name, d: `${c.areas.slice(0, 4).join(", ")} and more. ${c.state} GST code: ${c.code}.`, href: cityPath(c), more: `Hotel bill in ${c.name}` }))} />
      </Section>
      <Section tone="pink" title="Your city is not here?" narrow>
        <p className="prose">We can also try to help with hotels in other Indian cities. Send the hotel name, full address and your stay dates, and we will tell you if we can reach it.</p>
      </Section>
      <CtaBand />
    </>
  );
}
