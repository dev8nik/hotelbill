// Contact details come from .env.local (NEXT_PUBLIC_...). The values after || are only used if one is missing.
// These are baked in at build time, so rebuild / redeploy after changing them.
const phone = process.env.NEXT_PUBLIC_PHONE || "+91 98765 43210";

export const SITE = {
  name: "HotelBill",
  tagline: "Claim Made Easy",
  domain: "hotelbill.in",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://hotelbill.in").replace(/\/+$/, ""),
  phone,
  phoneHref: phone.replace(/[^\d+]/g, ""),
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || "919876543210").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_EMAIL || "info@hotelbill.in",
  city: "Pune",
  region: "Maharashtra",
  country: "India",
  address: process.env.NEXT_PUBLIC_ADDRESS || "Pune, Maharashtra, India",
  hours: "Mon-Sun, 24x7 support",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/#how", label: "How It Works" },
  { href: "/#why", label: "Benefits" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact Us" },
];
