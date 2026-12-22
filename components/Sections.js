import Link from "next/link";
import { Arrow, Check } from "./Icons";
import JsonLd from "./JsonLd";
import { SITE } from "@/lib/site";

export function Section({ id, title, sub, tone = "", children, narrow = false }) {
  return (
    <section id={id} className={`sec ${tone}`}>
      <div className={`wrap${narrow ? " narrow" : ""}`}>
        {title && (
          <div className="sec-head">
            <h2>{title}</h2>
            {sub && <p>{sub}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

// trail: [{ name, path }] after Home. Shows breadcrumb links and adds the matching schema.
export function PageHero({ title, sub, trail, note }) {
  const all = [{ name: "Home", path: "" }, ...trail];
  return (
    <section className="phero">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE.url}${c.path}` })),
        }}
      />
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          {all.map((c, i) =>
            i < all.length - 1 ? (
              <span key={c.name}><Link href={c.path || "/"}>{c.name}</Link> / </span>
            ) : (
              <span key={c.name} aria-current="page">{c.name}</span>
            )
          )}
        </nav>
        <h1>{title}</h1>
        {sub && <p className="phero-sub">{sub}</p>}
        {note && <p className="phero-note">{note}</p>}
        <Link href="/contact#request" className="btn btn-white btn-sm">
          Request Bill Help <Arrow width={16} height={16} />
        </Link>
      </div>
    </section>
  );
}

// items: [{ t, d, href? }]
export function Cards({ items, cols = 3 }) {
  return (
    <div className={`cards c${cols}`}>
      {items.map((it) =>
        it.href ? (
          <Link className="card" href={it.href} key={it.t}>
            <h3>{it.t}</h3>
            <p>{it.d}</p>
            <span className="more">{it.more || "Read more"} →</span>
          </Link>
        ) : (
          <div className="card" key={it.t}>
            <h3>{it.t}</h3>
            <p>{it.d}</p>
          </div>
        )
      )}
    </div>
  );
}

export function Steps({ items }) {
  return (
    <ol className="steplist">
      {items.map((s) => (
        <li key={s.t}>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

export function Checks({ items, cols = 2 }) {
  return (
    <ul className={`checks c${cols}`}>
      {items.map((t) => (
        <li key={t}>
          <span><Check width={13} height={13} /></span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Accordion({ items }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Table({ head, rows }) {
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i ? "" : "lead-cell"}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Long text pages (services and blog posts).
export function Article({ sections, links }) {
  return (
    <div className="article">
      {sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p?.map((t) => <p key={t}>{t}</p>)}
          {s.quote && <blockquote>{s.quote}</blockquote>}
          {s.steps && <Steps items={s.steps} />}
          {s.list && <ul className="dots">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
          {s.table && <Table {...s.table} />}
        </section>
      ))}
      {links && (
        <section>
          <h2>Official sources</h2>
          <ul className="dots">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.t}</a></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export function CtaBand({ title = "Need a copy of your hotel bill?", text = "Send your stay details. We will check them and tell you the next step.", href = "/contact#request" }) {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-btns">
          <Link href={href} className="btn btn-white">Request Bill Help <Arrow width={16} height={16} /></Link>
          <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-line">WhatsApp Us</a>
        </div>
      </div>
    </section>
  );
}
