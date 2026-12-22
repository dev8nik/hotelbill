// Tiny user-agent parser (no dependency) - enough for browser / OS / device type.
export function parseUA(ua = "") {
  let browser = "Unknown";
  const m = (re) => (ua.match(re) || [])[1];

  if (/Edg(e|A|iOS)?\//.test(ua)) browser = `Edge ${m(/Edg(?:e|A|iOS)?\/([\d.]+)/) || ""}`;
  else if (/OPR\/|Opera/.test(ua)) browser = `Opera ${m(/OPR\/([\d.]+)/) || ""}`;
  else if (/SamsungBrowser\//.test(ua)) browser = `Samsung Internet ${m(/SamsungBrowser\/([\d.]+)/) || ""}`;
  else if (/Firefox|FxiOS/.test(ua)) browser = `Firefox ${m(/(?:Firefox|FxiOS)\/([\d.]+)/) || ""}`;
  else if (/Chrome|CriOS/.test(ua)) browser = `Chrome ${m(/(?:Chrome|CriOS)\/([\d.]+)/) || ""}`;
  else if (/Safari/.test(ua)) browser = `Safari ${m(/Version\/([\d.]+)/) || ""}`;
  if (/; wv\)|FBAN|FBAV|Instagram/.test(ua)) browser += " (in-app browser)";

  let os = "Unknown";
  if (/Windows NT/.test(ua)) os = "Windows";
  else if (/Android/.test(ua)) os = `Android ${m(/Android ([\d.]+)/) || ""}`;
  else if (/iPhone|iPad|iPod/.test(ua)) os = `iOS ${(m(/OS ([\d_]+)/) || "").replace(/_/g, ".")}`;
  else if (/Mac OS X/.test(ua)) os = "macOS";
  else if (/CrOS/.test(ua)) os = "ChromeOS";
  else if (/Linux/.test(ua)) os = "Linux";

  let device = "Desktop";
  if (/iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua))) device = "Tablet";
  else if (/Mobi|iPhone|Android/.test(ua)) device = "Mobile";

  const model = m(/Android [\d.]+; ([^;)]+)/);
  return { browser: browser.trim(), os: os.trim(), device, model: model ? model.trim() : "" };
}

export function getIP(headers) {
  const xff = headers.get("x-forwarded-for");
  return (
    (xff && xff.split(",")[0].trim()) ||
    headers.get("x-real-ip") ||
    headers.get("cf-connecting-ip") ||
    ""
  );
}

function isPrivate(ip) {
  return (
    !ip ||
    ip === "::1" ||
    /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|fc|fd|fe80)/i.test(ip)
  );
}

// Location from hosting headers (Vercel / Cloudflare) first, then a free IP lookup as fallback.
export async function getGeo(headers, ip) {
  const dec = (v) => {
    try {
      return v ? decodeURIComponent(v) : "";
    } catch {
      return v || "";
    }
  };
  const city = dec(headers.get("x-vercel-ip-city")) || dec(headers.get("cf-ipcity"));
  const region = dec(headers.get("x-vercel-ip-country-region")) || dec(headers.get("cf-region"));
  const country = dec(headers.get("x-vercel-ip-country")) || dec(headers.get("cf-ipcountry"));
  if (city || country) return { city, region, country, isp: "" };

  if (isPrivate(ip)) return { city: "", region: "", country: "", isp: "" };
  try {
    const r = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });
    const j = await r.json();
    if (j && j.success) {
      return {
        city: j.city || "",
        region: j.region || "",
        country: j.country || "",
        isp: j.connection?.isp || "",
      };
    }
  } catch {
    /* lookup failed - leave blank */
  }
  return { city: "", region: "", country: "", isp: "" };
}
