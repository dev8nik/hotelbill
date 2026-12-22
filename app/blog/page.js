import { Section, PageHero, Cards, CtaBand } from "@/components/Sections";
import { posts } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Hotel Claim and Booking Guides for India",
  description: "Simple guides on claiming hotel expenses, writing to your company, finding genuine hotels, paying less and checking your hotel bill.",
  path: "/blog",
});

const card = (s) => ({ t: posts[s].h1, d: posts[s].description, href: `/blog/${s}`, more: "Read the guide" });
const booking = ["how-to-find-genuine-hotel-in-india", "how-to-book-hotels-at-lower-price", "things-to-check-before-booking-a-hotel", "hotel-check-in-and-check-out-checklist"];
const claims = Object.keys(posts).filter((s) => !booking.includes(s));

export default function Blog() {
  return (
    <>
      <PageHero title="Hotel claim and booking guides" sub="Practical help for work trips, from choosing a hotel to getting your money back." trail={[{ name: "Blog", path: "/blog" }]} />
      <Section title="Claiming your hotel expense"><Cards items={claims.map(card)} cols={2} /></Section>
      <Section tone="pink" title="Choosing and booking a hotel"><Cards items={booking.map(card)} cols={2} /></Section>
      <CtaBand />
    </>
  );
}
