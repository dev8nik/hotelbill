import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTracker from "@/components/PageTracker";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

const google = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  ...(google ? { verification: { google } } : {}),
};

const org = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/icon.png`,
      image: `${SITE.url}/images/hotel-building-exterior.jpg`,
      description: "Consultancy that helps hotel guests get bill copies from hotels and understand company claims.",
      telephone: SITE.phone,
      email: SITE.email,
      address: { "@type": "PostalAddress", streetAddress: "Aryan 79, Jadhav Wadi, Chikhali", addressLocality: "Pimpri-Chinchwad", addressRegion: "Maharashtra", postalCode: "411062", addressCountry: "IN" },
      areaServed: { "@type": "Country", name: "India" },
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: SITE.url, inLanguage: "en-IN", publisher: { "@id": `${SITE.url}/#organization` } },
  ],
};

export const viewport = { themeColor: "#c8102e", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <JsonLd data={org} />
        <Header />
        <main>{children}</main>
        <Footer />
        <PageTracker />
        <Analytics />
      </body>
    </html>
  );
}
