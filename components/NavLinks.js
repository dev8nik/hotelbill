"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const HASHES = ["#how", "#why"];

export default function NavLinks({ items, mobile = false, phone }) {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    setHash(window.location.hash);
    const f = () => setHash(window.location.hash);
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, [pathname]);

  function active(href) {
    if (href.startsWith("/#")) return pathname === "/" && hash === href.slice(1);
    if (href === "/") return pathname === "/" && !HASHES.includes(hash);
    return pathname === href || pathname.startsWith(href + "/");
  }

  function onClick(e, href) {
    // same-page hash links do not fire hashchange in Next, so set it manually
    setHash(href.includes("#") ? "#" + href.split("#")[1] : "");
    const d = e.currentTarget.closest("details");
    if (d) d.removeAttribute("open");
  }

  const links = items.map((n) => (
    <Link
      key={n.href}
      href={n.href}
      className={active(n.href) ? "active" : ""}
      aria-current={active(n.href) ? "page" : undefined}
      onClick={(e) => onClick(e, n.href)}
    >
      {n.label}
    </Link>
  ));

  if (mobile) {
    return (
      <div className="mmenu-list">
        {links}
        {phone && <a href={`tel:${phone.href}`}>{phone.text}</a>}
      </div>
    );
  }
  return (
    <nav className="nav" aria-label="Main">
      {links}
    </nav>
  );
}
