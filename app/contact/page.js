import QuoteForm from "@/components/QuoteForm";
import { Phone, Mail, Pin } from "@/components/Icons";
import { Section, PageHero, Steps } from "@/components/Sections";
import { steps } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us for Hotel Bill Help: Call, WhatsApp, Email",
  description: `Contact ${SITE.name} on ${SITE.phone}, WhatsApp or email. Send your stay details to request a hotel bill copy or help with your claim.`,
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" sub="Send your stay details, or call us if you want to talk first." trail={[{ name: "Contact", path: "/contact" }]} />
      <Section id="request" title="Request help with your hotel bill">
        <div className="contact-grid">
          <div className="gen-form"><QuoteForm source="Contact page" /></div>
          <div className="contact-info">
            <h3>{SITE.name}</h3>
            <a href={`tel:${SITE.phoneHref}`} className="ico-line dark"><Phone width={22} height={22} /> {SITE.phone}</a>
            <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="ico-line dark"><Phone width={22} height={22} /> WhatsApp us</a>
            <a href={`mailto:${SITE.email}`} className="ico-line dark"><Mail width={22} height={22} /> {SITE.email}</a>
            <span className="ico-line dark"><Pin width={22} height={22} /> {SITE.address}</span>
            <a className="btn btn-red btn-sm" href={SITE.mapHref} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            <p>Please call before you visit the office.</p>
          </div>
        </div>
      </Section>
      <Section tone="pink" title="What happens after you send the form"><Steps items={steps} /></Section>
    </>
  );
}
