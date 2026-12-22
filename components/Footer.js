import Link from "next/link";
import Logo from "./Logo";
import { Phone, Mail, Pin } from "./Icons";
import { SITE } from "@/lib/site";
import { services } from "@/lib/services";
import { cities, cityPath } from "@/lib/cities";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <Logo light />
          <p>We help hotel guests get their bill from the hotel and understand their company claim.</p>
        </div>
        <div>
          <h2>Services</h2>
          {Object.entries(services).map(([s, v]) => <Link key={s} href={`/${s}`}>{v.nav}</Link>)}
        </div>
        <div>
          <h2>Popular cities</h2>
          {cities.slice(0, 7).map((c) => <Link key={c.slug} href={cityPath(c)}>{c.name}</Link>)}
          <Link href="/cities">All cities</Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link href="/about">About us</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`tel:${SITE.phoneHref}`} className="ico-line"><Phone width={18} height={18} /> {SITE.phone}</a>
          <a href={`mailto:${SITE.email}`} className="ico-line"><Mail width={18} height={18} /> {SITE.email}</a>
          <span className="ico-line"><Pin width={18} height={18} /> {SITE.address}</span>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>© {new Date().getFullYear()} {SITE.name}</span>
        <span>Real stays only. Bills are issued by the hotel.</span>
      </div>
    </footer>
  );
}
