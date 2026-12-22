import { SITE } from "@/lib/site";
import { services } from "@/lib/services";
import { cities, cityPath } from "@/lib/cities";
import { posts } from "@/lib/blog";

// Served at /sitemap.xml - submit this in Google Search Console. New pages are added by themselves.
export default function sitemap() {
  return [
    "", ...Object.keys(services).map((s) => `/${s}`), "/cities", ...cities.map(cityPath),
    "/blog", ...Object.keys(posts).map((s) => `/blog/${s}`), "/about", "/faq", "/contact", "/privacy-policy",
  ].map((p) => ({ url: `${SITE.url}${p}` }));
}
