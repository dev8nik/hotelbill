const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const Bed = (p) => (
  <svg {...base} {...p}>
    <path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
    <circle cx="7" cy="11" r="1.6" />
  </svg>
);
export const Calendar = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);
export const Rupee = (p) => (
  <svg {...base} {...p}>
    <path d="M7 5h10M7 9h10M7 5c6 0 6 8 0 8h-.5l7.5 6" />
  </svg>
);
export const Download = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 20h16" />
  </svg>
);
export const Bolt = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
  </svg>
);
export const Shield = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.500-1 8-4 8-9V6z" fill="currentColor" stroke="none" />
    <path d="m8.500 12 2.500 2.500 4.500-5" stroke="#fff" />
  </svg>
);
export const Cloud = (p) => (
  <svg {...base} {...p}>
    <path d="M7 18a4 4 0 0 1-.5-8 5.500 5.500 0 0 1 10.600 1A3.500 3.500 0 0 1 17 18z" fill="currentColor" stroke="none" />
    <path d="M12 9v6m0 0-2.500-2.500M12 15l2.500-2.500" stroke="#fff" />
  </svg>
);
export const Headset = (p) => (
  <svg {...base} {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="6" rx="1.500" />
    <rect x="17" y="13" width="4" height="6" rx="1.500" />
    <path d="M19 19c0 2-3 2.500-6 2.500" />
  </svg>
);
export const Check = (p) => (
  <svg {...base} {...p} strokeWidth={3}>
    <path d="m5 12.500 4.500 4.500L19 7.500" />
  </svg>
);
export const Doc = (p) => (
  <svg {...base} {...p}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
);
export const Phone = (p) => (
  <svg {...base} {...p}>
    <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);
export const Mail = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const Pin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z" />
    <circle cx="12" cy="9" r="2.500" />
  </svg>
);
export const Arrow = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);
export const Play = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M8 5v14l11-7z" />
  </svg>
);
export const Plane = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M21 16v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z" />
  </svg>
);
export const Star = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none" width={14} height={14}>
    <path d="m12 2 3 6.500 7 .8-5.200 4.800 1.400 7L12 17.500 5.800 21l1.400-7L2 9.300l7-.8z" />
  </svg>
);
export const Youtube = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M21.600 7.200a2.500 2.500 0 0 0-1.700-1.800C18.400 5 12 5 12 5s-6.400 0-7.900.4a2.500 2.500 0 0 0-1.700 1.800C2 8.700 2 12 2 12s0 3.300.4 4.800a2.500 2.500 0 0 0 1.700 1.800C5.600 19 12 19 12 19s6.400 0 7.900-.4a2.500 2.500 0 0 0 1.700-1.800c.4-1.500.4-4.800.4-4.800s0-3.300-.4-4.800zM10 15V9l5.200 3z" />
  </svg>
);
export const Facebook = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M13.500 22v-8.500H16l.5-3.300h-3V8.200c0-1 .4-1.700 1.800-1.700h1.500V3.600c-.3 0-1.300-.1-2.400-.1-2.500 0-4.100 1.500-4.100 4.200v2.500H7.500v3.300h2.800V22z" />
  </svg>
);
export const Instagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.500" cy="6.500" r="1" fill="currentColor" />
  </svg>
);
export const Linkedin = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M4.500 9h3v11h-3zM6 4a1.800 1.800 0 1 1 0 3.600A1.800 1.800 0 0 1 6 4zM10 9h2.900v1.500c.5-.9 1.600-1.700 3.200-1.700 3.200 0 3.900 2.100 3.900 4.900V20h-3v-5.700c0-1.400 0-3-1.900-3s-2.100 1.400-2.100 2.900V20h-3z" />
  </svg>
);
export const Bag = (p) => (
  <svg {...base} {...p} viewBox="0 0 48 48" width={56} height={56} fill="none">
    <rect x="9" y="14" width="30" height="26" rx="4" fill="#f4b41a" stroke="#c98a00" />
    <path d="M18 14v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" stroke="#c98a00" />
    <path d="M17 20v14M31 20v14" stroke="#c98a00" />
  </svg>
);
export const Bell = (p) => (
  <svg viewBox="0 0 120 80" width={120} height={80} aria-hidden {...p}>
    <defs>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe08a" />
        <stop offset="1" stopColor="#c98a00" />
      </linearGradient>
    </defs>
    <path d="M18 62c0-24 18-38 42-38s42 14 42 38z" fill="url(#gold)" />
    <rect x="52" y="14" width="16" height="10" rx="4" fill="#e0a21a" />
    <rect x="6" y="62" width="108" height="10" rx="5" fill="#b9770b" />
    <path d="M32 54c4-14 14-22 26-24" stroke="#fff6cf" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
  </svg>
);
