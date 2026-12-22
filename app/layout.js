import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTracker from "@/components/PageTracker";
import { SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Hotel Bill for Claim in Pune - Generate & Claim Your Hotel Bill | HotelBill",
    template: "%s",
  },
  description:
    "HotelBill helps travellers in Pune create claim-ready hotel bills fast. Free quote, 24x7 support. Serving Hinjewadi, Kharadi, Koregaon Park, Baner, Wakad, Hadapsar and all of Pune.",
  keywords: [
    "hotel bill for claim Pune",
    "hotel bill generator Pune",
    "hotel invoice for reimbursement Pune",
    "travel claim hotel bill Pune",
    "hotel bill Hinjewadi",
    "hotel bill Kharadi",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hotel Bill for Claim in Pune | HotelBill",
    description: "Generate claim-ready hotel bills in Pune. Free quote, 24x7 support.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/hotel-building-exterior.jpg", width: 1262, height: 946, alt: "HotelBill - hotel bill support for travel claims in Pune" }],
  },
  twitter: { card: "summary_large_image" },
  other: { "geo.region": "IN-MH", "geo.placename": "Pune", "geo.position": "18.5204;73.8567", ICBM: "18.5204, 73.8567" },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/images/hotel-building-exterior.jpg`,
  telephone: SITE.phone,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: 18.5204, longitude: 73.8567 },
  areaServed: ["Pune", "Hinjewadi", "Kharadi", "Koregaon Park", "Baner", "Wakad", "Hadapsar", "Pimpri-Chinchwad"],
  openingHours: "Mo-Su 00:00-23:59",
  priceRange: "Free",
};

export const viewport = { themeColor: "#c8102e", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <PageTracker />
      </body>
    </html>
  );
}
