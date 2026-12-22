import Link from "next/link";
import { Section, PageHero, Article, Accordion, Cards, Checks, CtaBand } from "@/components/Sections";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/services";
import { cities, cityPath } from "@/lib/cities";
import { need } from "@/lib/content";
import { ORG, pageMeta, serviceSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";

// Service pages (lib/services.js) and city pages (lib/cities.js). Any other address shows the 404 page.
export const dynamicParams = false;
export const generateStaticParams = () => [
  ...Object.keys(services).map((slug) => ({ slug })),
  ...cities.map((c) => ({ slug: cityPath(c).slice(1) })),
];

const findCity = (slug) => cities.find((c) => cityPath(c) === `/${slug}`);
const cityMeta = (c) => ({
  title: `Hotel Bill for Claim in ${c.name}: Lost or Duplicate Copy`,
  description: `Need a hotel bill for claim in ${c.name}? We help you get a lost or duplicate bill from your hotel in ${c.areas[0]}, ${c.areas[1]} and other areas.`,
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services[slug];
  const { title, description } = s || cityMeta(findCity(slug));
  return pageMeta({ title, description, path: `/${slug}`, type: s?.article ? "article" : "website" });
}

export default async function Page({ params }) {
  const { slug } = await params;
  return services[slug] ? <Service slug={slug} s={services[slug]} /> : <City c={findCity(slug)} />;
}

function Service({ slug, s }) {
  const path = `/${slug}`;
  return (
    <>
      <JsonLd
        data={
          s.article
            ? { "@context": "https://schema.org", "@type": "Article", headline: s.h1, description: s.description, image: `${SITE.url}/images/hotel-claim-paperwork.jpg`, datePublished: "2026-12-22", author: { "@type": "Organization", name: SITE.name, url: SITE.url }, publisher: ORG, mainEntityOfPage: `${SITE.url}${path}` }
            : serviceSchema({ name: s.nav, description: s.description, path })
        }
      />
      <PageHero title={s.h1} sub={s.intro} trail={[{ name: s.nav, path }]} />
      <div className="wrap narrow sec"><Article sections={s.sections} links={s.links} /></div>
      <Section tone="pink" title="Common questions" narrow><Accordion items={s.faq} /></Section>
      <Section title="Related help">
        <Cards items={s.related.map((r) => ({ t: services[r].nav, d: services[r].description, href: `/${r}` }))} />
      </Section>
      <CtaBand />
    </>
  );
}

function City({ c }) {
  const path = cityPath(c);
  const i = cities.indexOf(c);
  const near = [1, 2, 3, 4].map((n) => cities[(i + n) % cities.length]);
  const stateTax = c.slug === "chandigarh" ? "CGST and UTGST" : "CGST and SGST";
  return (
    <>
      <JsonLd data={serviceSchema({ name: `Hotel bill for claim in ${c.name}`, description: cityMeta(c).description, path, area: c.name })} />
      <PageHero title={`Hotel bill for claim in ${c.name}`} sub={c.intro} trail={[{ name: "Cities", path: "/cities" }, { name: c.name, path }]} />
      <Section id="request">
        <div className="contact-grid">
          <div className="gen-form"><QuoteForm source={`${c.name} page`} city={c.name} /></div>
          <div className="article">
            <section>
              <h2>Hotel stays in {c.name}</h2>
              <p>{c.local}</p>
              <p><b>Tip:</b> {c.tip}</p>
            </section>
            <section>
              <h2>Popular areas to stay in {c.name}</h2>
              <ul className="chips left">{c.areas.map((a) => <li key={a}>{a}</li>)}</ul>
              <p>Your hotel is in another part of {c.name}? Send the details and we will check.</p>
            </section>
          </div>
        </div>
      </Section>
      <Section tone="pink" title={`What to check on a ${c.name} hotel bill`} narrow>
        <p className="prose">
          The bill should show your name, the correct dates and the amount you paid. If the hotel is registered for GST
          in {c.name}, its GSTIN should start with <b>{c.code}</b>, the code for {c.state}. The tax is normally shown as {stateTax}.
          Read more about the <Link href="/hotel-gst-bill">hotel GST bill</Link> and the <Link href="/hotel-bill-format">details a hotel bill should have</Link>.
        </p>
      </Section>
      <Section title="Keep these ready" narrow>
        <Checks items={need} cols={2} />
        <p className="note">Bill lost completely? See <Link href="/lost-hotel-bill">how to get a duplicate hotel bill</Link>.</p>
      </Section>
      <Section tone="pink" title={`${c.name} hotel bill questions`} narrow><Accordion items={c.faq} /></Section>
      <Section title="Other cities">
        <ul className="chips">
          {near.map((n) => <li key={n.slug}><Link href={cityPath(n)}>Hotel bill in {n.name}</Link></li>)}
          <li><Link href="/cities">All cities</Link></li>
        </ul>
      </Section>
    </>
  );
}
