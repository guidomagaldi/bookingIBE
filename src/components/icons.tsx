import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number | string };

const base = (size?: number | string): React.SVGAttributes<SVGSVGElement> => ({
  width: size ?? 20,
  height: size ?? 20,
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": "true",
  focusable: false as unknown as boolean,
});

export function ChevronDown({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeft({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightCircle({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M10 8l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CartIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M3 4h2l3 12h11l2-8H6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1.6" fill="currentColor" />
      <circle cx="18" cy="20" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function LoginArrow({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M14 4h5v16h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 12h12m-3-3l3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FlightIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M2 14l9-9 1 1-3 8 5-1 4-4 1 1-4 6-1.5 1.5L11 17l-3 4-1-1 1-4-3-1z" fill="currentColor" />
    </svg>
  );
}

export function HotelIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M3 10V20H21V10" stroke="currentColor" strokeWidth="2" />
      <path d="M3 10L12 4L21 10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <rect x="9" y="13" width="6" height="7" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function CarIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M3 16v-3l2-5h14l2 5v3" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <rect x="3" y="13" width="18" height="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="7" cy="18" r="1.6" fill="currentColor" />
      <circle cx="17" cy="18" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function CalendarIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function UsersIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M3 19c1-3.5 4-5 6-5s5 1.5 6 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
      <path d="M14 19c0.5-2.5 2.5-4 4-4s3.5 1.5 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MapPinIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function ManageIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CheckInIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M9 4h6a2 2 0 012 2v13a2 2 0 01-2 2H9a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="currentColor" strokeWidth="2" />
      <path d="M9 9h6M9 13h6M9 17h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function StatusIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PawIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <ellipse cx="6" cy="9" rx="1.7" ry="2.4" fill="currentColor" />
      <ellipse cx="18" cy="9" rx="1.7" ry="2.4" fill="currentColor" />
      <ellipse cx="9" cy="5.5" rx="1.5" ry="2" fill="currentColor" />
      <ellipse cx="15" cy="5.5" rx="1.5" ry="2" fill="currentColor" />
      <path d="M12 11c-3 0-5.5 2.5-5.5 5 0 1.7 1.5 3 3 3 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c1.5 0 3-1.3 3-3 0-2.5-2.5-5-5.5-5z" fill="currentColor" />
    </svg>
  );
}

export function BoardingPassIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M3 8h18v8H3z" stroke="currentColor" strokeWidth="2" />
      <path d="M9 8v8M15 8v8" stroke="currentColor" strokeWidth="2" strokeDasharray="2 2" />
    </svg>
  );
}

export function GroupsIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="7" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="11" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M3 19c.5-2 2.5-4 4-4M21 19c-.5-2-2.5-4-4-4M7 19c.5-3 2.5-5 5-5s4.5 2 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PlaneIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M2.5 16.5l8-2 5 5 2-1-2.5-7 4.5-3.5a2 2 0 10-2.8-2.8L13.2 9 6.2 6.5l-1 2 5 5-7.7 3z" fill="currentColor" />
    </svg>
  );
}

export function PopcornIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M5 9c0-1 1-2 2-2 .3-1 1.3-2 2.5-2 .5-1 1.5-1.5 2.5-1.5S13.5 4 14 5c1.2 0 2.2 1 2.5 2 1 0 2 1 2 2v1H5V9z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 10l1 11h10l1-11" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 10v11M15 10v11M12 10v11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function InfoIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11v5M12 8.5v.001" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GlobeIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function SearchIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MegaphoneIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M3 10v4l11 5V5l-11 5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 8a4 4 0 010 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function TwitterX({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M4 4l7 9-7 7h2l6-6 4 6h4l-7-9 6-7h-2l-5 5-3-5H4z" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.4l.6-3H13V9c0-.6.4-1 1-1z" fill="currentColor" />
    </svg>
  );
}

export function YouTubeIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <rect x="2" y="6" width="20" height="12" rx="3" fill="currentColor" />
      <path d="M10 9.5v5l5-2.5z" fill="white" />
    </svg>
  );
}

export function InstagramIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="7" r="1" fill="currentColor" />
    </svg>
  );
}

export function LinkedInIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" />
      <rect x="6.5" y="9" width="2.5" height="8" fill="white" />
      <circle cx="7.75" cy="6.5" r="1.4" fill="white" />
      <path d="M11 17v-8h2.4v1.2c.4-.7 1.3-1.5 2.6-1.5 2 0 3 1.3 3 3.6V17h-2.5v-4.4c0-1.1-.4-1.8-1.4-1.8s-1.6.8-1.6 1.8V17H11z" fill="white" />
    </svg>
  );
}

export function ChatPenguinIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size ?? 56)} viewBox="0 0 64 64" {...rest}>
      <ellipse cx="32" cy="34" rx="22" ry="26" fill="#111111" />
      <ellipse cx="32" cy="40" rx="14" ry="18" fill="#ffffff" />
      <circle cx="24" cy="28" r="3" fill="#ffffff" />
      <circle cx="40" cy="28" r="3" fill="#ffffff" />
      <circle cx="24" cy="29" r="1.6" fill="#111111" />
      <circle cx="40" cy="29" r="1.6" fill="#111111" />
      <path d="M28 33h8l-4 5z" fill="#E17D46" />
      <ellipse cx="20" cy="56" rx="6" ry="3" fill="#E17D46" />
      <ellipse cx="44" cy="56" rx="6" ry="3" fill="#E17D46" />
    </svg>
  );
}

export function ChileFlagIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size ?? 24)} viewBox="0 0 24 16" {...rest}>
      <rect width="24" height="8" y="0" fill="#ffffff" />
      <rect width="24" height="8" y="8" fill="#D52B1E" />
      <rect width="9" height="8" fill="#0039A6" />
      <polygon points="4.5,2 5.2,3.7 7,3.7 5.6,4.7 6.1,6.4 4.5,5.4 2.9,6.4 3.4,4.7 2,3.7 3.8,3.7" fill="#fff" />
    </svg>
  );
}

export function MachBankWordmark({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size ?? 24)} viewBox="0 0 140 28" {...rest}>
      <text x="0" y="20" fontFamily="Lato, sans-serif" fontSize="18" fontWeight="900" fill="#7A2BFF">MACH</text>
      <text x="62" y="20" fontFamily="Lato, sans-serif" fontSize="18" fontWeight="700" fill="#111111">BANK</text>
    </svg>
  );
}

export function BciWordmark({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size ?? 24)} viewBox="0 0 80 28" {...rest}>
      <path d="M2 6h10l4 8-4 8H2z" fill="#E17D46" />
      <text x="22" y="20" fontFamily="Lato, sans-serif" fontSize="20" fontWeight="900" fill="#111111">Bci</text>
    </svg>
  );
}

export function LiderBciWordmark({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size ?? 24)} viewBox="0 0 80 28" {...rest}>
      <text x="0" y="14" fontFamily="Lato, sans-serif" fontSize="11" fontWeight="700" fill="#111111">lider</text>
      <text x="0" y="24" fontFamily="Lato, sans-serif" fontSize="9" fontWeight="700" fill="#E14632">★ Bci</text>
    </svg>
  );
}
