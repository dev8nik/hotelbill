import Link from "next/link";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import { Phone, Arrow } from "./Icons";
import { NAV, SITE } from "@/lib/site";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-in">
        <Logo />
        <NavLinks items={NAV} />
        <a className="callbox" href={`tel:${SITE.phoneHref}`}>
          <span className="callico">
            <Phone width={20} height={20} />
          </span>
          <span>
            <b>{SITE.phone}</b>
            <small>Call us</small>
          </span>
        </a>
        <Link href="/contact#request" className="btn btn-red btn-sm">
          Request Bill Help <Arrow width={16} height={16} />
        </Link>
        <details className="mmenu">
          <summary aria-label="Menu">
            <span />
            <span />
            <span />
          </summary>
          <NavLinks items={NAV} mobile phone={{ href: SITE.phoneHref, text: SITE.phone }} />
        </details>
      </div>
    </header>
  );
}
