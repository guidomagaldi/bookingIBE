import Link from "next/link";
import { ASSETS } from "@/lib/assets";
import { CartIcon, ChevronDown, ChileFlagIcon, LoginArrow } from "@/components/icons";

const NAV: { label: string }[] = [
  { label: "Ofertas / Destinos" },
  { label: "Mi Reserva" },
  { label: "Beneficios Flyware" },
  { label: "Información para tu viaje" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#111111]/10 bg-white">
      <div className="container-jetsmart flex h-[88px] items-center justify-between gap-6">
        <Link href="/" aria-label="Flyware home" className="shrink-0 inline-flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.logo} alt="Flyware" width={140} height={36} className="h-7 w-auto" />
          <span className="text-[15px] font-medium text-[#111111]/70">Labs</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <button
              key={item.label}
              type="button"
              className="inline-flex items-center gap-1 text-[15px] font-medium text-[#111111] transition-colors hover:text-[#0118D8]"
            >
              {item.label}
              <ChevronDown size={16} className="text-[#111111]" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-[#0118D8] px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-[#000FAA]"
          >
            Iniciar Sesión
            <LoginArrow size={16} />
          </a>

          <button
            type="button"
            aria-label="Carrito"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C1C1C1] text-[#111111] transition-colors hover:border-[#111111]"
          >
            <CartIcon size={20} />
            <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E14632] px-1 text-[10px] font-bold text-white">
              0
            </span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#111111] transition-colors hover:text-[#0118D8]"
          >
            <ChileFlagIcon size={20} className="rounded-sm shadow-sm" />
            Chile
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
