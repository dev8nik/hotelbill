"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks({ items, mobile = false, phone }) {
  const pathname = usePathname();

  function active(href) {
    if (href === "/") return pathname === "/";
    if (href === "/cities" && pathname.startsWith("/hotel-bill-for-claim-")) return true;
    return pathname === href || pathname.startsWith(href + "/");
  }

  function onClick(e) {
    const d = e.currentTarget.closest("details");
    if (d) d.removeAttribute("open");
  }

  const links = items.map((n) => (
    <Link
      key={n.href}
      href={n.href}
      className={active(n.href) ? "active" : ""}
      aria-current={active(n.href) ? "page" : undefined}
      onClick={onClick}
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
