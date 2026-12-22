import { SITE } from "@/lib/site";

// Served at /sitemap.xml - submit this in Google Search Console.
export default function sitemap() {
  return ["", "/about", "/faq", "/contact"].map((p) => ({ url: `${SITE.url}${p}` }));
}
