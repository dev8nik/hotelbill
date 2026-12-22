import { SITE } from "./site";

const image = { url: "/images/hotel-building-exterior.jpg", width: 1262, height: 946, alt: "Hotel building exterior" };

// Title, description, canonical and social preview for one page.
export function pageMeta({ title, description, path, type = "website" }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE.name, locale: "en_IN", type, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export const ORG = { "@id": `${SITE.url}/#organization` };

export const serviceSchema = ({ name, description, path, area }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: `${SITE.url}${path}`,
  serviceType: "Hotel bill copy assistance",
  provider: ORG,
  areaServed: area ? { "@type": "City", name: area } : { "@type": "Country", name: "India" },
});
