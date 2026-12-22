import Link from "next/link";
import Logo from "./Logo";
import { Phone, Mail, Pin, Plane, Youtube, Facebook, Instagram, Linkedin } from "./Icons";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <Logo light />
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Our Services</h4>
          <Link href="/#generate">Hotel Bill</Link>
          <Link href="/#how">Claim Support</Link>
          <Link href="/#generate">Download Bill</Link>
        </div>
        <div>
          <h4>Contact Us</h4>
          <a href={`tel:${SITE.phoneHref}`} className="ico-line">
            <Phone width={18} height={18} /> {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="ico-line">
            <Mail width={18} height={18} /> {SITE.email}
          </a>
          <span className="ico-line">
            <Pin width={18} height={18} /> {SITE.address}
          </span>
        </div>
        <div>
          <h4>Follow Us</h4>
          <div className="social">
            <a href="#" aria-label="YouTube"><Youtube width={20} height={20} /></a>
            <a href="#" aria-label="Facebook"><Facebook width={20} height={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram width={20} height={20} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin width={20} height={20} /></a>
          </div>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>© {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</span>
        <span>
          Travel Smart. Claim Easy. <Plane width={20} height={20} style={{ verticalAlign: "middle" }} />
        </span>
      </div>
    </footer>
  );
}
