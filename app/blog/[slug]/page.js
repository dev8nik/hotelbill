import { Section, PageHero, Article, Accordion, Cards, CtaBand } from "@/components/Sections";
import JsonLd from "@/components/JsonLd";
import { posts } from "@/lib/blog";
import { services } from "@/lib/services";
import { ORG, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(posts).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return pageMeta({ ...posts[slug], path: `/blog/${slug}`, type: "article" });
}

function related(href) {
  if (href === "/cities") return { t: "Hotel bill help by city", d: "Find local areas and GST codes for 15 cities.", href };
  const p = href.startsWith("/blog/") ? posts[href.slice(6)] : services[href.slice(1)];
  return { t: p.nav || p.h1, d: p.description, href };
}

export default async function Post({ params }) {
  const { slug } = await params;
  const p = posts[slug];
  const path = `/blog/${slug}`;
  const date = new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org", "@type": "BlogPosting", headline: p.h1, description: p.description,
          image: `${SITE.url}/images/hotel-claim-paperwork.jpg`, datePublished: p.date, dateModified: p.date,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url }, publisher: ORG, mainEntityOfPage: `${SITE.url}${path}`,
        }}
      />
      <PageHero title={p.h1} sub={p.intro} note={`Published ${date}`} trail={[{ name: "Blog", path: "/blog" }, { name: p.h1, path }]} />
      <div className="wrap narrow sec"><Article sections={p.sections} links={p.links} /></div>
      <Section tone="pink" title="Common questions" narrow><Accordion items={p.faq} /></Section>
      <Section title="Read next"><Cards items={p.related.map(related)} /></Section>
      <CtaBand />
    </>
  );
}
