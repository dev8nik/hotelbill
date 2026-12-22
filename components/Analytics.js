"use client";

import { useEffect } from "react";
import Script from "next/script";

const ID = process.env.NEXT_PUBLIC_GA_ID;

// Google Analytics. Loads only when NEXT_PUBLIC_GA_ID is set in .env.local.
// Tracks phone, WhatsApp and email clicks. The form sends "generate_lead" after a successful request.
export default function Analytics() {
  useEffect(() => {
    if (!ID) return;
    const onClick = (e) => {
      const href = e.target.closest?.("a")?.href || "";
      const name = href.startsWith("tel:") ? "phone_click" : href.includes("wa.me/") ? "whatsapp_click" : href.startsWith("mailto:") ? "email_click" : "";
      if (name) window.gtag?.("event", name, { page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" />
      <Script id="ga" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${ID}');`}
      </Script>
    </>
  );
}
