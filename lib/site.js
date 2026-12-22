// Contact details come from .env.local (NEXT_PUBLIC_...). The values after || are used if one is missing.
// These are baked in at build time, so rebuild / redeploy after changing them.
const phone = process.env.NEXT_PUBLIC_PHONE || "+91 82490 99316";
const address =
  process.env.NEXT_PUBLIC_ADDRESS || "Aryan 79, Jadhav Wadi, Chikhali, Pimpri-Chinchwad, Maharashtra 411062";
const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP || "918249099316").replace(/\D/g, "");

export const SITE = {
  name: "Hotel Bill For Claim",
  domain: "hotelbillforclaim.in",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://hotelbillforclaim.in").replace(/\/+$/, ""),
  phone,
  phoneHref: phone.replace(/[^\d+]/g, ""),
  whatsappHref: `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello, I need a copy of my hotel bill for claim.")}`,
  email: process.env.NEXT_PUBLIC_EMAIL || "info@hotelbillforclaim.in",
  address,
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/lost-hotel-bill", label: "Lost Bill" },
  { href: "/hotel-bill-for-reimbursement", label: "Reimbursement" },
  { href: "/hotel-bill-pdf", label: "PDF Bill" },
  { href: "/cities", label: "Cities" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
