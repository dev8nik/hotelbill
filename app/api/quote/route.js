import nodemailer from "nodemailer";
import { parseUA, getIP, getGeo } from "@/lib/device";
import { SITE } from "@/lib/site";
import { newTicket, ticketOk, markTicketUsed, limited, hasLink } from "@/lib/spam";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// strip control chars / line breaks (prevents email header injection) and cap length
const clean = (v, n = 200) =>
  String(v ?? "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, n);

const fmtDate = (v) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
  return m ? `${m[3]}-${m[2]}-${m[1]}` : clean(v, 20);
};

const IST = (ts) =>
  ts
    ? new Date(ts).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }) + " IST"
    : "";

// the form asks for a signed ticket when it opens and sends it back with the request
export function GET() {
  return Response.json({ ticket: newTicket() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || req.headers.get("sec-fetch-site") === "cross-site")
    return Response.json({ error: "Invalid request." }, { status: 400 });

  // bots fill the hidden field - pretend success
  if (body.website) return Response.json({ ok: true });

  const ip = getIP(req.headers);
  // no ticket, too fast, or too old - the form gets a new ticket and retries by itself
  if (!ticketOk(body.ticket))
    return Response.json({ error: "Please wait a few seconds and try again.", retry: true }, { status: 400 });

  const name = clean(body.name, 80);
  const mobile = clean(body.mobile, 20);
  const email = clean(body.email, 120);
  const hotel = clean(body.hotel, 120);
  const amount = clean(body.amount, 20);

  const city = clean(body.city, 60);
  const need = clean(body.need, 60);
  const proof = clean(body.proof, 60);

  if (!name || !hotel || !city || !need || !proof)
    return Response.json({ error: "Please fill in all fields." }, { status: 400 });
  if (body.agree !== "yes")
    return Response.json({ error: "Please tick the box to confirm your details are true." }, { status: 400 });
  if (!/^[0-9+ ]{10,14}$/.test(mobile))
    return Response.json({ error: "Please enter a valid mobile number." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!(Number(amount) > 0))
    return Response.json({ error: "Please enter a valid amount." }, { status: 400 });

  const [cin, cout] = [body.checkin, body.checkout].map((d) => (/^\d{4}-\d{2}-\d{2}$/.test(d || "") ? Date.parse(d) : NaN));
  if (!(cout > cin))
    return Response.json({ error: "Check-out must be after check-in. Please correct the dates." }, { status: 400 });
  // a bill copy is only for a stay that has started; future dates are for new bookings
  const upcoming = need.startsWith("Hotel for");
  if (!upcoming && cin > Date.now() + 24 * 60 * 60 * 1000)
    return Response.json({ error: "Your check-in date is in the future. For a new trip, choose \"Hotel for an upcoming stay\"." }, { status: 400 });
  if (!upcoming && proof.startsWith("Not needed"))
    return Response.json({ error: "Please choose the proof of stay you can share." }, { status: 400 });

  if ([name, hotel, city, need, proof].some(hasLink))
    return Response.json({ error: "Please remove links from the form." }, { status: 400 });

  // limits per 10 minutes: visitor, mobile, email, and a total cap so the inbox can never be flooded
  if (
    limited(`ip:${ip || "unknown"}`, 6) ||
    limited(`m:${mobile.replace(/\D/g, "").slice(-10)}`, 4) ||
    limited(`e:${email.toLowerCase()}`, 4) ||
    limited("all", 20)
  )
    return Response.json({ error: "Too many requests. Please try again later or call us." }, { status: 429 });

  const ua = req.headers.get("user-agent") || "";
  const dev = parseUA(ua);
  const geo = await getGeo(req.headers, ip);
  const c = body.client || {};
  const pages = (Array.isArray(c.pages) ? c.pages : []).filter((p) => p && typeof p === "object").slice(-15).reverse();

  const line = "----------------------------------------";
  const lines = [
    `New "Hotel Bill For Claim" request from ${SITE.domain}:`,
    ``,
    `Name: ${name}`,
    `Mobile: ${mobile}`,
    `Email: ${email}`,
    `Request Type: ${need}`,
    `Hotel Name: ${hotel}`,
    `Hotel City: ${city}`,
    `Check-in Date: ${fmtDate(body.checkin)}`,
    `Check-out Date: ${fmtDate(body.checkout)}`,
    `Amount Paid / Budget: ${amount}`,
    `Proof Available: ${proof}`,
    `Confirmed Details Are True: Yes`,
    `Form Source: ${clean(body.source, 100)}`,
    `Submitted At: ${IST(Date.now())}`,
    ``,
    line,
    `CUSTOMER DEVICE & LOCATION INFORMATION`,
    line,
    ``,
    `IP Address: ${ip || "Unknown"}`,
    ``,
    `Approximate City: ${geo.city || "Unknown"}`,
    `State / Region: ${geo.region || "Unknown"}`,
    `Country: ${geo.country || "Unknown"}`,
    geo.isp ? `Internet Provider: ${geo.isp}` : null,
    ``,
    `Browser: ${dev.browser}`,
    `Operating System: ${dev.os}`,
    `Device Type: ${dev.device}`,
    dev.model ? `Device Model: ${dev.model}` : null,
    c.screen ? `Screen: ${clean(c.screen, 80)}` : null,
    c.language ? `Language: ${clean(c.language, 20)}` : null,
    c.timezone ? `Timezone: ${clean(c.timezone, 40)}` : null,
    c.connection ? `Connection: ${clean(c.connection, 10)}` : null,
    ``,
    line,
    `VISITOR JOURNEY ON YOUR SITE`,
    line,
    ``,
    `First Visit: ${IST(c.firstVisit) || "Unknown"}`,
    `Landing Page: ${clean(c.landing, 300) || "Unknown"}`,
    `Came From (Referrer): ${clean(c.referrer, 300) || "Direct / none"}`,
    `Form Submitted On: ${clean(c.pageUrl, 300) || "Unknown"}`,
    ``,
    `Recent Pages Visited (latest first):`,
    ...(pages.length
      ? pages.map(
          (p, i) =>
            `${i + 1}. ${clean(p.u, 300)}${p.d ? `  [${clean(p.d, 80)}]` : ""}${p.t ? `  - ${IST(p.t)}` : ""}`
        )
      : ["(no page history available)"]),
    ``,
    line,
  ].filter((l) => l !== null);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.error("Mail env vars missing. Quote was:\n" + lines.join("\n"));
    return Response.json({ error: "Email is not configured on the server yet." }, { status: 500 });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 465,
      secure: (Number(SMTP_PORT) || 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: MAIL_TO,
      replyTo: email,
      subject: `Hotel Bill For Claim Request - ${name}`,
      text: lines.join("\n"),
    });
    markTicketUsed(body.ticket);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Mail error:", err);
    return Response.json({ error: "Could not send your request. Please call us instead." }, { status: 500 });
  }
}
