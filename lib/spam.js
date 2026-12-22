import { createHmac, timingSafeEqual } from "node:crypto";

// Invisible spam protection for the quote form. No CAPTCHA, no setup, customers see nothing.
// (The hidden "honeypot" trap field is in components/QuoteForm.js.)

const MIN_AGE = 3 * 1000; // a real person needs more than 3 seconds to fill the form
const MAX_AGE = 12 * 60 * 60 * 1000;
const WINDOW = 10 * 60 * 1000;

const sign = (ts) =>
  createHmac("sha256", `hotelbill-form:${process.env.SMTP_PASS || ""}`).update(String(ts)).digest("hex");

/* ---- signed form ticket: bots that post straight to the API do not have one ---- */
export function newTicket() {
  const ts = Date.now();
  return `${ts}.${sign(ts)}`;
}

const used = new Map(); // tickets already used on this server instance

export function ticketOk(ticket) {
  const [ts, sig] = String(ticket ?? "").split(".");
  if (!/^\d{13}$/.test(ts) || !/^[0-9a-f]{64}$/.test(sig || "")) return false;
  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(sign(ts)))) return false;
  const age = Date.now() - Number(ts);
  return age >= MIN_AGE && age <= MAX_AGE && !used.has(sig);
}

export function markTicketUsed(ticket) {
  const now = Date.now();
  for (const [k, t] of used) if (now - t > MAX_AGE) used.delete(k);
  used.set(String(ticket).split(".")[1], now);
}

/* ---- limits: true when `key` was seen more than `max` times in 10 minutes ---- */
const hits = new Map();
export function limited(key, max) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, a] of hits) if (now - a[a.length - 1] > WINDOW) hits.delete(k);
  const arr = (hits.get(key) || []).filter((t) => now - t < WINDOW);
  if (arr.length >= max) return true;
  arr.push(now);
  hits.set(key, arr);
  return false;
}

/* ---- links and code never belong in a name or hotel name ---- */
export const hasLink = (s) => /https?:|www\.|<[a-z/]|\[(url|link)/i.test(s);
