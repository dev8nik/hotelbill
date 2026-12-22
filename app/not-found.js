import Link from "next/link";
import { Section, Cards } from "@/components/Sections";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Section narrow>
      <h1 className="page-h">Page not found</h1>
      <p className="prose">The address may be wrong, or the page may have moved. Try one of these pages.</p>
      <br />
      <Cards cols={2} items={[
        { t: "Lost or duplicate hotel bill", d: "Get a copy from the hotel where you stayed.", href: "/lost-hotel-bill" },
        { t: "Contact us", d: "Send your stay details or call us.", href: "/contact" },
      ]} />
      <p className="center-link"><Link href="/">Go to the home page →</Link></p>
    </Section>
  );
}
