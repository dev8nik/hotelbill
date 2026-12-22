"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bed, Calendar, Rupee, User, PhoneIcon, MailIcon } from "./FormIcons";
import { readTrail } from "./PageTracker";

const getTicket = () =>
  fetch("/api/quote", { cache: "no-store" })
    .then((r) => r.json())
    .then((j) => j.ticket || "")
    .catch(() => "");

export default function QuoteForm({ source, city = "" }) {
  const [state, setState] = useState({ status: "idle", msg: "" });
  const ticket = useRef("");

  useEffect(() => {
    getTicket().then((t) => (ticket.current = t));
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.checkout <= data.checkin) {
      setState({ status: "err", msg: "Check-out must be after check-in. Please correct the dates." });
      return;
    }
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
      window.gtag?.("event", "generate_lead", { source });
      setState({ status: "ok", msg: "Thank you. We have your request and will contact you about the next step." });
    } catch (err) {
      setState({ status: "err", msg: err.message });
    }
    // new ticket for the next submit
    getTicket().then((t) => (ticket.current = t));
  }

  return (
    <form className="qform" onSubmit={onSubmit} noValidate={false}>
      <div className="qform-head">
        <Bed width={38} height={38} />
        <div>
          <h2>Request your hotel bill</h2>
          <p>For guests who stayed or are planning a stay.</p>
        </div>
      </div>
      <div className="qform-body">
        <label className="lbl">
          What do you need?
          <select name="need" required defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Lost bill</option>
            <option>Duplicate copy</option>
            <option>GST bill or correction</option>
            <option>Help with my company claim</option>
            <option>Hotel for an upcoming stay</option>
          </select>
        </label>
        <div className="field-row">
          <label className="lbl">
            Your name
            <span className="field"><User width={20} height={20} /><input name="name" required maxLength={80} autoComplete="name" /></span>
          </label>
          <label className="lbl">
            Mobile number
            <span className="field"><PhoneIcon width={20} height={20} /><input name="mobile" type="tel" required pattern="[0-9+ ]{10,14}" title="Enter 10 to 14 digits" maxLength={14} autoComplete="tel" /></span>
          </label>
        </div>
        <label className="lbl">
          Email
          <span className="field"><MailIcon width={20} height={20} /><input name="email" type="email" required maxLength={120} autoComplete="email" /></span>
        </label>
        <div className="field-row">
          <label className="lbl">
            Hotel name
            <span className="field"><Bed width={20} height={20} /><input name="hotel" required maxLength={120} /></span>
          </label>
          <label className="lbl">
            Hotel city
            <span className="field"><input name="city" required maxLength={60} defaultValue={city} /></span>
          </label>
        </div>
        <div className="field-row">
          <label className="lbl">
            Check-in date
            <span className="field"><Calendar width={20} height={20} /><input name="checkin" type="date" required /></span>
          </label>
          <label className="lbl">
            Check-out date
            <span className="field"><Calendar width={20} height={20} /><input name="checkout" type="date" required /></span>
          </label>
        </div>
        <div className="field-row">
          <label className="lbl">
            Amount paid or budget
            <span className="field"><Rupee width={20} height={20} /><input name="amount" type="number" min="1" step="any" required /></span>
          </label>
          <label className="lbl">
            Proof you can share
            <select name="proof" required defaultValue="">
              <option value="" disabled>Choose one</option>
              <option>Booking confirmation</option>
              <option>UPI, card or bank record</option>
              <option>Message or email from hotel</option>
              <option>Not needed: upcoming stay</option>
            </select>
          </label>
        </div>
        {/* honeypot - real people never fill this */}
        <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        <label className="agree">
          <input type="checkbox" name="agree" value="yes" required />
          <span>These details are true and match my real stay or plan. I agree to the <Link href="/privacy-policy">privacy policy</Link>, which explains the location and visit data sent with this form.</span>
        </label>
        <button className="btn btn-red btn-block" disabled={state.status === "loading"}>
          {state.status === "loading" ? "Sending..." : "Send Request"}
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
