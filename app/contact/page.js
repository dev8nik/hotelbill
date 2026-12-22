import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { Phone, Mail, Pin, Facebook, Instagram, Linkedin, Youtube } from "@/components/Icons";
import { Section, PageHero, Cards, Checks, Stats, Chips, Accordion, Reviews, CtaBand } from "@/components/Sections";
import { SITE } from "@/lib/site";
import * as C from "@/lib/content";

export const metadata = {
  title: "Contact HotelBill - Free Quote for Hotel Bill in Pune",
  description: "Get a free quote for your hotel bill claim in Pune. Call, WhatsApp, email or use the form. Support 24x7.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero title="Contact Us" sub="Get your free hotel bill quote in Pune - we reply fast." />

      <Section id="quote" title="Get Your Free Quote" sub="Fill in your stay details and our Pune team will contact you.">
        <div className="contact-grid">
          <div className="gen-form">
            <QuoteForm source="Contact page - Free Quote" title={false} />
          </div>
          <div className="contact-info">
            <a href={`tel:${SITE.phoneHref}`} className="ico-line dark"><Phone width={22} height={22} /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="ico-line dark"><Mail width={22} height={22} /> {SITE.email}</a>
            <span className="ico-line dark"><Pin width={22} height={22} /> {SITE.address}</span>
            <p>Support team available 24x7.</p>
          </div>
        </div>
      </Section>

      <Section tone="pink" title="Reach Us Your Way">
        <div className="cards c4">
          <a className="card" href={`tel:${SITE.phoneHref}`}><span className="card-ico">📞</span><h3>Call</h3><p>{SITE.phone}</p></a>
          <a className="card" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"><span className="card-ico">💬</span><h3>WhatsApp</h3><p>Chat with our team</p></a>
          <a className="card" href={`mailto:${SITE.email}`}><span className="card-ico">✉️</span><h3>Email</h3><p>{SITE.email}</p></a>
          <a className="card" href="https://maps.google.com/?q=Pune,Maharashtra" target="_blank" rel="noopener noreferrer"><span className="card-ico">📍</span><h3>Location</h3><p>{SITE.address}</p></a>
        </div>
      </Section>

      <Section title="Support Hours">
        <div className="tbl-wrap">
          <table className="tbl">
            <tbody>
              {C.hoursRows.map(([a, b]) => (
                <tr key={a}><td>{a}</td><td className="yes">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="pink" title="How Your Quote Works"><Cards items={C.quoteSteps} /></Section>

      <Section title="What to Include in Your Request"><Checks items={C.include} cols={2} /></Section>

      <Section tone="pink" title="How Fast We Reply"><Stats items={C.responseStats} /></Section>

      <Section title="Pune Areas We Serve"><Chips items={C.areas} /></Section>

      <Section tone="pink" title="Common Reasons to Contact Us"><Cards items={C.contactReasons} cols={4} /></Section>

      <Section title="Corporate & HR Enquiries" sub="Regular travel in Pune? Let's set up easy support for your team."><Cards items={C.hr} cols={4} /></Section>

      <Section tone="pink" title="Documents to Keep Ready"><Checks items={C.docsChecklist} cols={2} /></Section>

      <Section title="Your Privacy"><Cards items={C.security} cols={4} /></Section>

      <Section tone="pink" title="Clear and Fair Pricing"><Cards items={C.payment} /></Section>

      <Section title="Find Us in Pune" sub="Please call before visiting so we can arrange a time.">
        <div className="map-card">
          <Pin width={40} height={40} />
          <div>
            <h3>{SITE.address}</h3>
            <p>Serving Koregaon Park, Hinjewadi, Kharadi, Baner, Wakad, Hadapsar and all of Pune.</p>
          </div>
          <a className="btn btn-red btn-sm" href="https://maps.google.com/?q=Pune,Maharashtra" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </div>
      </Section>

      <Section tone="pink" title="We Speak Your Language"><Chips items={["English", "हिन्दी (Hindi)", "मराठी (Marathi)"]} /></Section>

      <Section title="Quick Answers" narrow><Accordion items={C.contactFaq} /></Section>

      <Section tone="pink" title="Customer Reviews"><Reviews /></Section>

      <Section title="Partner With Us" sub="Working with travellers in Pune? Let's collaborate."><Cards items={C.partner} /></Section>

      <Section tone="pink" title="Feedback & Complaints" narrow>
        <p className="prose">
          Your feedback helps us improve. If anything went wrong, write to{" "}
          <a href={`mailto:${SITE.email}`}><b>{SITE.email}</b></a> and we will respond promptly.
        </p>
        <div className="social center">
          <a href="#" aria-label="YouTube"><Youtube width={20} height={20} /></a>
          <a href="#" aria-label="Facebook"><Facebook width={20} height={20} /></a>
          <a href="#" aria-label="Instagram"><Instagram width={20} height={20} /></a>
          <a href="#" aria-label="LinkedIn"><Linkedin width={20} height={20} /></a>
        </div>
      </Section>

      <CtaBand title="Ready to get your hotel bill?" text="Send your details now - it takes less than a minute." href="#quote" />
    </>
  );
}
