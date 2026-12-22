import { PageHero, Article } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: `Privacy Policy | ${SITE.name}`,
  description: "What details our website collects, why we need them, who we share them with and how to ask us to correct or delete them.",
  path: "/privacy-policy",
});

const sections = [
  { h: "What you give us", p: ["When you send the form, we receive your name, mobile number, email, hotel, city, stay dates, amount paid, the type of help and proof you selected, and any booking reference."] },
  { h: "What the website collects", p: ["The form also sends your IP address, approximate location, browser and device type, screen size, language and time zone, the page that brought you here, and up to 15 pages you opened on this website. The page list is kept in your own browser until you send the form or clear your browser data.", "We use this to prevent misuse and understand your request. If website analytics are switched on, Google Analytics may also use cookies to count visits and clicks."] },
  { h: "Why we use your details", list: ["To contact you about your request", "To help the hotel find your stay", "To guide you on your claim", "To stop spam and false requests"] },
  { h: "Who we share them with", p: ["We share the details needed to find your bill with the hotel or booking provider you named. Our email and website hosting providers also process the data for us. To find an approximate location, the website may send your IP address to a lookup service. We do not sell your details."] },
  { h: "How long we keep them", p: ["We keep your request for as long as we need it to help you and to keep our business records."] },
  { h: "Your choices", p: [`You can ask us to show, correct or delete your details, or withdraw your consent. Email ${SITE.email} or call ${SITE.phone}.`, "Please do not send your full Aadhaar number, card number, PIN or OTP. We do not need them to start your request."] },
  { h: "Contact", p: [`${SITE.name}, ${SITE.address}`, "Last updated: 22 December 2026"] },
];

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy policy" sub="What we collect, why we need it and the choices you have." trail={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
      <div className="wrap narrow sec"><Article sections={sections} /></div>
    </>
  );
}
