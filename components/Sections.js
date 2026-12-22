import Link from "next/link";
import { Arrow, Star, Check } from "./Icons";
import { reviews } from "@/lib/content";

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

export function PageHero({ title, sub, crumb }) {
  return (
    <section className="phero">
      <div className="wrap">
        <p className="crumb">
          <Link href="/">Home</Link> / <span>{crumb || title}</span>
        </p>
        <h1>{title}</h1>
        {sub && <p className="phero-sub">{sub}</p>}
        <Link href="/contact#quote" className="btn btn-white btn-sm">
          Get Free Quote <Arrow width={16} height={16} />
        </Link>
      </div>
    </section>
  );
}

export function Cards({ items, cols = 3 }) {
  return (
    <div className={`cards c${cols}`}>
      {items.map((it) => (
        <div className="card" key={it.t}>
          <span className="card-ico">{it.e}</span>
          <h3>{it.t}</h3>
          <p>{it.d}</p>
        </div>
      ))}
    </div>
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

export function Stats({ items }) {
  return (
    <div className="stats">
      {items.map((s) => (
        <div key={s.l}>
          <b>{s.n}</b>
          <span>{s.l}</span>
        </div>
      ))}
    </div>
  );
}

export function Chips({ items }) {
  return (
    <ul className="chips">
      {items.map((t) => (
        <li key={t}>{t}</li>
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

export function Reviews() {
  return (
    <div className="rev-grid">
      {reviews.map((r) => (
        <figure className="rev" key={r.n}>
          <span className="avatar" style={{ background: `url(/images/${r.img}.jpg) center / cover, ${r.c}` }}>
            {r.n[0]}
          </span>
          <div>
            <blockquote>“{r.q}”</blockquote>
            <figcaption>
              {r.n}
              <span className="stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} />
                ))}
              </span>
            </figcaption>
          </div>
        </figure>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Need a hotel bill for your claim in Pune?", text = "Get your free quote today. Our team is available 24x7.", btn = "Get Free Quote", href = "/contact#quote" }) {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link href={href} className="btn btn-white">
          {btn} <Arrow width={16} height={16} />
        </Link>
      </div>
    </section>
  );
}

export function Plans({ items }) {
  return (
    <div className="cards c3 plans">
      {items.map((p) => (
        <div className={`card plan${p.hot ? " hot" : ""}`} key={p.t}>
          <h3>{p.t}</h3>
          <b className="price">{p.p}</b>
          <p>{p.d}</p>
          <Checks items={p.f} cols={1} />
          <Link href="/contact#quote" className={`btn btn-sm ${p.hot ? "btn-white" : "btn-red"}`}>
            Get Free Quote
          </Link>
        </div>
      ))}
    </div>
  );
}

export function CompareTable({ rows }) {
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <thead>
          <tr>
            <th></th>
            <th>HotelBill</th>
            <th>Doing it yourself</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b, c]) => (
            <tr key={a}>
              <td>{a}</td>
              <td className="yes">{b}</td>
              <td>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Guides({ items }) {
  return (
    <div className="cards c3">
      {items.map((g, i) => (
        <Link href="/faq" className="card guide" key={g.t}>
          <span className="card-ico">{["📘", "🗺️", "⚠️"][i % 3]}</span>
          <h3>{g.t}</h3>
          <p>{g.d}</p>
          <span className="more">Read more →</span>
        </Link>
      ))}
    </div>
  );
}
