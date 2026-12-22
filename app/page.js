import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import {
  Bolt, Shield, Cloud, Headset, Check, Doc, Bed, Arrow, Bell, Bag, Star,
} from "@/components/Icons";
import { LogoMark } from "@/components/Logo";
import {
  Section, Cards, Checks, Stats, Chips, Accordion, Reviews, Plans, CompareTable, Guides,
} from "@/components/Sections";
import { FillPhoto, Split } from "@/components/Photos";
import * as C from "@/lib/content";

const features = [
  { icon: <Bolt width={34} height={34} />, t: "Instant Bill", t2: "Generation" },
  { icon: <Shield width={34} height={34} />, t: "Claim Support", t2: "Made Easy" },
  { icon: <Cloud width={38} height={38} />, t: "Download & Save", t2: "Your Bill" },
  { icon: <Headset width={34} height={34} />, t: "24x7 Support", t2: "" },
];

const why = ["Simple & Fast Process", "Accurate Bill Format", "Supports Claim Systems", "Free Forever"];

const steps = [
  { icon: <Bed width={34} height={34} />, a: "Enter Hotel Details", b: "& Stay Info" },
  { icon: <Doc width={34} height={34} />, a: "Generate Bill", b: "Download PDF" },
  { icon: <Check width={30} height={30} />, a: "Use for Claim", b: "& Reimbursement", dark: true },
];

export default function Home() {
  return (
    <>
      {/* 1. HERO */}
      <section className="hero">
        <div className="hero-art">
          <FillPhoto name="hotel" eager sizes="(max-width: 760px) 100vw, 62vw" position="center 25%" />
        </div>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <span className="pill">Hotel Bill Claim in Pune</span>
            <h1>
              Generate &amp; Claim
              <br />
              Your <em>Hotel Bill</em>
            </h1>
            <p className="lead">
              Quickly create hotel bills, manage claims
              <br />
              and keep your records organized - made for Pune travellers.
            </p>
            <ul className="ticks">
              <li><Check width={12} height={12} /> Easy to Use</li>
              <li><Check width={12} height={12} /> 100% Free</li>
              <li><Check width={12} height={12} /> Download Instantly</li>
            </ul>
            <div className="hero-cta">
              <Link href="#generate" className="btn btn-red">
                <Doc width={20} height={20} /> Create Your Bill Now <Arrow width={16} height={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURE STRIP */}
      <section className="wrap">
        <div className="strip">
          {features.map((f) => (
            <div key={f.t} className="strip-item">
              <span className="strip-ico">{f.icon}</span>
              <p>
                {f.t}
                {f.t2 && <br />}
                {f.t2}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. GENERATE + INVOICE */}
      <section id="generate" className="wrap gen">
        <div className="gen-form">
          <QuoteForm />
        </div>
        <div className="gen-room">
          <FillPhoto name="room" sizes="(max-width: 1060px) 1px, 760px" />
        </div>
        <div className="invoice-wrap">
          <div className="invoice">
            <div className="inv-top">
              <LogoMark size={44} />
              <div>
                <b>Hotel<i>Bill</i></b>
                <small>Claim Made Easy</small>
              </div>
            </div>
            <hr />
            <h3>Hotel Invoice</h3>
            <dl>
              <dt>Hotel Name</dt><dd>: Grand Stay Hotel</dd>
              <dt>Check-in Date</dt><dd>: 15-12-2026</dd>
              <dt>Check-out Date</dt><dd>: 17-12-2026</dd>
              <dt>Total Amount</dt><dd>: ₹ 8,500/-</dd>
            </dl>
            <hr />
            <p className="thanks">Thank you for staying with us!</p>
          </div>
          <div className="seal">
            <Star /><b>100%</b><span>Authentic<br />Bill</span>
          </div>
        </div>
      </section>

      {/* 4 + 5. WHY + HOW */}
      <section className="wrap why-how">
        <div id="why" className="why">
          <h2>Why Choose HotelBill?</h2>
          <ul>
            {why.map((w) => (
              <li key={w}>
                <span><Check width={14} height={14} /></span> {w}
              </li>
            ))}
          </ul>
          <Bell className="why-bell" />
        </div>
        <div id="how" className="how">
          <h2 className="ttl"><span>How It Works?</span></h2>
          <p className="sub">Just 3 Easy Steps</p>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step-wrap" key={s.a}>
                <div className="step">
                  <span className="num">{i + 1}</span>
                  <span className={`step-ico${s.dark ? " dark" : ""}`}>{s.icon}</span>
                  <p>
                    {s.a}
                    <br />
                    {s.b}
                  </p>
                </div>
                {i < 2 && <Arrow className="step-arrow" width={22} height={22} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STATS */}
      <Section title="Trusted by Travellers Across Pune" sub="Hotel bill and claim support for the city's business and leisure visitors.">
        <Stats items={C.stats} />
      </Section>

      {/* 7. SERVICES */}
      <Section tone="pink" title="Our Hotel Bill Services in Pune" sub="Everything you need to prepare and submit a hotel claim.">
        <Cards items={C.services} />
      </Section>

      {/* 8. AUDIENCES */}
      <Section title="Who Is HotelBill For?" sub="Anyone travelling to, from or within Pune.">
        <Cards items={C.audiences} />
      </Section>

      {/* 9. PUNE HUBS */}
      <Section tone="pink" title="Business Hubs in Pune We Support" sub="From IT parks to industrial belts and the city centre.">
        <Cards items={C.hubs} cols={4} />
      </Section>

      {/* 10. AREAS */}
      <Section title="Pune Areas We Cover" sub="Hotel bill help wherever you stay in and around Pune.">
        <Chips items={C.areas} />
      </Section>

      {/* 11. BILL INCLUDES */}
      <Section tone="pink" title="What Your Hotel Bill Includes" sub="A clear, claim-ready layout with every detail finance teams look for.">
        <Split name="paperwork">
          <Checks items={C.billIncludes} cols={1} />
        </Split>
      </Section>

      {/* 12. COMPARE */}
      <Section title="HotelBill vs Doing It Yourself" sub="See why travellers in Pune prefer a simple, guided process.">
        <CompareTable rows={C.compare} />
      </Section>

      {/* 13. PLANS */}
      <Section tone="pink" title="Simple, Free-to-Start Pricing" sub="Ask for a quote with no obligation.">
        <Plans items={C.plans} />
      </Section>

      {/* 14. DOCS */}
      <Section title="Documents to Keep Ready for Your Claim" sub="A quick checklist before you submit to your company.">
        <Checks items={C.docsChecklist} cols={2} />
      </Section>

      {/* 15. SECURITY */}
      <Section tone="pink" title="Privacy, Security & Speed" sub="Your details are handled with care.">
        <Cards items={C.security} cols={4} />
      </Section>

      {/* 16. TIPS */}
      <Section title="6 Tips for Faster Reimbursement" sub="Small habits that help claims clear quickly.">
        <Cards items={C.tips} />
      </Section>

      {/* 17. HR */}
      <Section tone="pink" title="Built for HR & Admin Teams in Pune" sub="Support for companies that manage regular business travel.">
        <Cards items={C.hr} cols={4} />
      </Section>

      {/* 18. PROMISE */}
      <Section title="Our Promise to You" sub="Four commitments behind every request.">
        <Cards items={C.promise} cols={4} />
      </Section>

      {/* 19. REVIEWS */}
      <Section tone="pink" title="What Our Users Say" sub="Trusted by Thousands of Travelers & Professionals">
        <Reviews />
      </Section>

      {/* 20. GUIDES */}
      <Section title="Helpful Guides" sub="Short reads to make your next claim easier.">
        <Guides items={C.guides} />
      </Section>

      {/* 21. FAQ PREVIEW */}
      <Section tone="pink" title="Quick Answers" sub="The questions we hear most from Pune travellers." narrow>
        <Accordion items={C.homeFaq} />
        <p className="center-link"><Link href="/faq">See all FAQs →</Link></p>
      </Section>

      {/* 22. HELP BANNER */}
      <section className="help">
        <div className="wrap help-in">
          <Bag className="help-bag" />
          <div>
            <h2>Need Help?</h2>
            <p>Our support team is here for you 24x7.</p>
          </div>
          <Link href="/contact" className="btn btn-white">
            Contact Us <Arrow width={16} height={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
