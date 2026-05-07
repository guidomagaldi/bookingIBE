import Image from "next/image";
import { ASSETS } from "@/lib/assets";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TwitterX,
  YouTubeIcon,
} from "@/components/icons";

const PAYMENT = [
  { name: "Webpay Plus", src: ASSETS.payment.webpay, w: 96, h: 32 },
  { name: "Red Compra", src: ASSETS.payment.redcompra, w: 88, h: 26 },
  { name: "Visa", src: ASSETS.payment.visa, w: 56, h: 26 },
  { name: "Mastercard", src: ASSETS.payment.mc, w: 44, h: 26 },
  { name: "Magna", src: ASSETS.payment.magna, w: 80, h: 26 },
  { name: "Diners Club", src: ASSETS.payment.dc, w: 60, h: 26 },
  { name: "American Express", src: ASSETS.payment.amex, w: 64, h: 26 },
  { name: "Mercado Pago", src: ASSETS.payment.mercadopago, w: 90, h: 28 },
];

const SOCIAL = [
  { Icon: TwitterX, label: "Twitter / X", href: "#" },
  { Icon: FacebookIcon, label: "Facebook", href: "#" },
  { Icon: YouTubeIcon, label: "YouTube", href: "#" },
  { Icon: InstagramIcon, label: "Instagram", href: "#" },
  { Icon: LinkedInIcon, label: "LinkedIn", href: "#" },
];

const COLUMNS = [
  {
    title: "Flyware",
    links: [
      "Quiénes Somos",
      "Nuestro Modelo",
      "Destinos",
      "Alianza MACHBANK, Bci y Lider Bci",
      "Alianza American Airlines",
      "Alianza Mastercard",
    ],
  },
  {
    title: "¿Necesitas Ayuda?",
    links: [
      "Centro de Ayuda",
      "Preguntas Frecuentes",
      "Solicitud cesión o retracto",
      "Devolución de tasas de embarque",
      "Cambios y devoluciones",
      "Estado de vuelo",
    ],
  },
  {
    title: "Transparencia",
    links: [
      "Condiciones del Contrato de Transporte",
      "Regulaciones Particulares",
      "Derechos del Pasajero",
      "Política de Privacidad Flyware Airlines",
      "Política de Privacidad American Airlines",
      "Términos y Condiciones programa AAdvantage®",
    ],
  },
  {
    title: "Trabaja con nosotros",
    links: ["Postula"],
  },
] as const;

const AWARDS = [
  { src: ASSETS.awards.skytrax, alt: "Skytrax", w: 64, h: 32 },
  { src: ASSETS.awards.ecommerce, alt: "eCommerce Award", w: 64, h: 32 },
  { src: ASSETS.awards.aadvantage, alt: "AAdvantage", w: 88, h: 26 },
  { src: ASSETS.awards.chaviation, alt: "ch-aviation", w: 70, h: 26 },
];

export function Footer() {
  return (
    <footer id="footer" className="border-t border-[#E5E5E5] bg-white">
      <div className="container-jetsmart py-8">
        {/* Row A — payments + socials */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <p className="text-sm font-bold text-[#111111]">Medios de pago</p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
              {PAYMENT.map((p) => (
                <li key={p.name}>
                  <Image
                    src={p.src}
                    alt={p.name}
                    width={p.w}
                    height={p.h}
                    className="h-7 w-auto object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="text-sm font-bold text-[#111111]">Síguenos en</p>
            <ul className="mt-3 flex items-center gap-3 md:justify-end">
              {SOCIAL.map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#111111] transition-colors hover:text-[#0118D8]"
                  >
                    <Icon size={22} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="my-8 border-[#E5E5E5]" />

        {/* Row B — link columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-base font-black text-[#111111]">{col.title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#111111]">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-colors hover:text-[#0118D8]">
                      {l}
                    </a>
                  </li>
                ))}
                {col.title !== "Trabaja con nosotros" && (
                  <li>
                    <a href="#" className="text-sm italic text-[#636363] hover:text-[#0118D8]">
                      Ver más
                    </a>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div className="border-t border-[#E5E5E5] bg-[#F2F2F2]">
        <div className="container-jetsmart flex flex-col items-center justify-between gap-4 py-4 md:flex-row">
          <p className="text-sm text-[#111111]">© 2026 Flyware Chile</p>
          <ul className="flex items-center gap-5">
            {AWARDS.map((a) => (
              <li key={a.alt}>
                <Image
                  src={a.src}
                  alt={a.alt}
                  width={a.w}
                  height={a.h}
                  className="h-7 w-auto opacity-80"
                />
              </li>
            ))}
          </ul>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.logo}
            alt="Flyware"
            width={120}
            height={28}
            className="h-7 w-auto opacity-30"
          />
        </div>
      </div>
    </footer>
  );
}
