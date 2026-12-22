import Link from "next/link";
import { SITE } from "@/lib/site";

export function LogoMark({ size = 56, light = false }) {
  const stroke = light ? "#fff" : "#c8102e";
  const body = light ? "#fff" : "#1b1b1f";
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 70 58" aria-hidden>
      <path d="M35 6 4 28h8v26h46V28h8z" fill="none" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      <path d="M31 2l1.200 2.500 2.800.4-2 2 .5 2.800L31 8.300l-2.500 1.400.5-2.800-2-2 2.800-.4z" fill="#f4b41a" transform="translate(4 -1)" />
      <rect x="15" y="36" width="40" height="14" rx="2" fill={body} />
      <rect x="15" y="31" width="9" height="19" rx="2" fill={body} />
      <circle cx="24" cy="40" r="3" fill={light ? "#7a0a0a" : "#fff"} />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`logo${light ? " logo-light" : ""}`} aria-label={`${SITE.name} home`}>
      <LogoMark light={light} />
      <span>
        <b>
          Hotel<i>Bill</i>
        </b>
        <small>{SITE.tagline}</small>
      </span>
    </Link>
  );
}
