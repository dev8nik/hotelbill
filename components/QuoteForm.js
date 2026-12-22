"use client";

import { useEffect, useRef, useState } from "react";
import { Bed, Calendar, Rupee, Download, User, PhoneIcon, MailIcon } from "./FormIcons";
import { readTrail } from "./PageTracker";

const getTicket = () =>
  fetch("/api/quote", { cache: "no-store" })
    .then((r) => r.json())
    .then((j) => j.ticket || "")
    .catch(() => "");

export default function QuoteForm({ source = "Home page - Generate Hotel Bill", title = true }) {
  const [state, setState] = useState({ status: "idle", msg: "" });
  const ticket = useRef("");

  useEffect(() => {
    getTicket().then((t) => (ticket.current = t));
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "loading", msg: "" });

    const trail = readTrail();
    const nav = navigator;
    const client = {
      screen: `${screen.width}x${screen.height} (viewport ${innerWidth}x${innerHeight}, ${devicePixelRatio}x)`,
      language: nav.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      touch: nav.maxTouchPoints > 0,
      connection: nav.connection?.effectiveType || "",
      pageUrl: location.href,
      firstVisit: trail.first,
      landing: trail.landing || "",
      referrer: trail.ref || document.referrer || "",
      pages: trail.pages || [],
    };

    try {
      const send = async () => {
        const res = await fetch("/api/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, source, client, ticket: ticket.current }),
        });
        return { res, json: await res.json().catch(() => ({})) };
      };
      let { res, json } = await send();
      if (json.retry) {
        // ticket missing or expired (page was open for hours): get a new one and try once more
        ticket.current = await getTicket();
        await new Promise((r) => setTimeout(r, 3500));
        ({ res, json } = await send());
      }
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setState({ status: "ok", msg: "Thank you! We received your request and will contact you shortly." });
    } catch (err) {
      setState({ status: "err", msg: err.message });
    }
    // new ticket for the next submit
    getTicket().then((t) => (ticket.current = t));
  }

  return (
    <form className="qform" onSubmit={onSubmit} noValidate={false}>
      {title && (
        <div className="qform-head">
          <Bed width={38} height={38} />
          <div>
            <h2>Generate Hotel Bill</h2>
            <p>Fill in the details and get your bill in seconds.</p>
          </div>
        </div>
      )}
      <div className="qform-body">
        <div className="field-row">
          <label className="field">
            <User width={20} height={20} />
            <input name="name" placeholder="Your Name" required maxLength={80} autoComplete="name" />
          </label>
          <label className="field">
            <PhoneIcon width={20} height={20} />
            <input name="mobile" placeholder="Mobile Number" required inputMode="numeric" pattern="[0-9+ ]{10,14}" maxLength={14} autoComplete="tel" />
          </label>
        </div>
        <label className="field">
          <MailIcon width={20} height={20} />
          <input name="email" type="email" placeholder="Email Address" required maxLength={120} autoComplete="email" />
        </label>
        <label className="field">
          <Bed width={20} height={20} />
          <input name="hotel" placeholder="Hotel Name" required maxLength={120} />
        </label>
        <div className="field-row">
          <label className="field">
            <Calendar width={20} height={20} />
            <input name="checkin" type="date" aria-label="Check-in Date" required />
          </label>
          <label className="field">
            <Calendar width={20} height={20} />
            <input name="checkout" type="date" aria-label="Check-out Date" required />
          </label>
        </div>
        <label className="field">
          <Rupee width={20} height={20} />
          <input name="amount" type="number" min="1" step="any" placeholder="Total Amount (₹)" required />
        </label>
        {/* honeypot - real people never fill this */}
        <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        <button className="btn btn-red btn-block" disabled={state.status === "loading"}>
          <Download width={20} height={20} />
          {state.status === "loading" ? "Sending..." : "Generate Bill"}
        </button>
        {state.msg && (
          <p role="status" className={`msg ${state.status}`}>
            {state.msg}
          </p>
        )}
      </div>
    </form>
  );
}
