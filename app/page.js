import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { Check, Doc, Arrow } from "@/components/Icons";
import { Section, Cards, Steps, Checks, Accordion, CtaBand } from "@/components/Sections";
import { FillPhoto, Split } from "@/components/Photos";
import JsonLd from "@/components/JsonLd";
import { need, steps, billIncludes, homeFaq } from "@/lib/content";
import { cities, cityPath } from "@/lib/cities";
import { posts } from "@/lib/blog";
import { pageMeta, serviceSchema } from "@/lib/seo";

const description =
  "Need a hotel bill for claim? We help you get a lost, duplicate or GST bill from the hotel where you stayed, and guide you through your company claim.";

export const metadata = pageMeta({
  title: "Hotel Bill for Claim: Get a Lost or Duplicate Bill",
  description,
  path: "/",
});

const services = [
  { t: "Lost or duplicate hotel bill", d: "We ask the hotel where you stayed to find your bill and send you a copy.", href: "/lost-hotel-bill", more: "Get a duplicate bill" },
  { t: "Hotel bill for reimbursement", d: "See which papers your accounts team checks, and fix what is missing.", href: "/hotel-bill-for-reimbursement", more: "See what you need" },
  { t: "Hotel bill in PDF", d: "Find your PDF copy, or ask the hotel to email one for your expense app.", href: "/hotel-bill-pdf", more: "Get a PDF copy" },
  { t: "Hotel GST bill", d: "Understand GST rates, GSTIN and what a company claim needs.", href: "/hotel-gst-bill", more: "Check GST details" },
  { t: "Claim process help", d: "Our consultants explain the steps and help you write the claim.", href: "/hotel-claim-help", more: "Get claim help" },
  { t: "Hotel bill format guide", d: "Check that your bill has every detail before you submit it.", href: "/hotel-bill-format", more: "Check your bill" },
];

const featured = ["how-to-claim-hotel-bill-from-company", "how-to-find-genuine-hotel-in-india", "things-to-check-before-booking-a-hotel"];

export default function Home() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Hotel bill for claim", description, path: "/" })} />
      <section className="hero">
        <div className="hero-art">
          <FillPhoto name="hotel" eager sizes="(max-width: 760px) 100vw, 62vw" position="center 25%" />
        </div>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>
              Get your <em>hotel bill for claim</em>
            </h1>
            <p className="lead">
              Lost your bill or need a duplicate? We help you get it from the hotel where you stayed, and guide you
              through your company&apos;s claim process.
            </p>
            <ul className="ticks">
              <li><Check width={12} height={12} /> Bill comes from the hotel</li>
              <li><Check width={12} height={12} /> Real stays only</li>
              <li><Check width={12} height={12} /> Fee told before we start</li>
            </ul>
            <div className="hero-cta">
              <Link href="#request" className="btn btn-red">
                <Doc width={20} height={20} /> Request My Hotel Bill <Arrow width={16} height={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="request" className="wrap gen">
        <div className="gen-form">
          <QuoteForm source="Home page - Request Hotel Bill" />
        </div>
        <div className="gen-room">
          <FillPhoto name="room" sizes="(max-width: 1060px) 1px, 760px" />
        </div>
        <div className="need">
          <h2>Keep these ready</h2>
          <ul>{need.map((n) => <li key={n}><Check width={14} height={14} /> {n}</li>)}</ul>
        </div>
      </section>

      <Section title="What is a hotel bill for claim?" narrow>
        <p className="prose">
          It is the bill you submit to get your hotel expense back, usually from your company after a work trip. It
          should come from the hotel, match your real stay and show the amount you paid. If you have lost it or never
          received it, the hotel is the right place to get a copy, and we can do the follow-up for you.
        </p>
      </Section>

      <Section tone="pink" title="How we can help" sub="Choose what you need today.">
        <Cards items={services} />
      </Section>

      <Section id="how" title="How to get your hotel bill through us">
        <Steps items={steps} />
        <p className="note">
          If the hotel cannot confirm your stay, we cannot provide a bill. We do not change dates or amounts.
        </p>
      </Section>

      <Section tone="pink" title="What a hotel bill should show" sub="Check these details before you submit your claim.">
        <Split name="paperwork">
          <Checks items={billIncludes} cols={1} />
        </Split>
      </Section>

      <Section title="Hotel bill help in major cities" sub="We work with hotels across India. Start with your city.">
        <ul className="chips">
          {cities.map((c) => <li key={c.slug}><Link href={cityPath(c)}>Hotel bill in {c.name}</Link></li>)}
        </ul>
        <p className="center-link"><Link href="/cities">See all cities and areas →</Link></p>
      </Section>

      <Section tone="pink" title="Helpful guides for your next trip">
        <Cards items={featured.map((s) => ({ t: posts[s].h1, d: posts[s].description, href: `/blog/${s}`, more: "Read the guide" }))} />
        <p className="center-link"><Link href="/blog">See all guides →</Link></p>
      </Section>

      <Section title="Questions about hotel bills for claim" narrow>
        <Accordion items={homeFaq} />
        <p className="center-link"><Link href="/faq">Read more questions →</Link></p>
      </Section>

      <CtaBand href="#request" />
    </>
  );
}
