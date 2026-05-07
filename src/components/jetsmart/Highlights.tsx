import Image from "next/image";
import { ASSETS } from "@/lib/assets";
import {
  ArrowRightCircle,
  BciWordmark,
  ChevronRight,
  LiderBciWordmark,
  MachBankWordmark,
} from "@/components/icons";

export function Highlights() {
  return (
    <section id="highlights" className="container-jetsmart space-y-6 py-10">
      <TravelUpBanner />
      <AllYouCanFlyBanner />
      <BottomCards />
    </section>
  );
}

function TravelUpBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0d1b2e] via-[#111111] to-[#0d1b2e] p-6 text-white md:p-8">
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_55%)] md:block" />
      <div className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        {/* Mascot */}
        <div className="relative md:col-span-3 md:flex md:justify-start">
          <Image
            src={ASSETS.highlights.travelUp}
            alt=""
            width={260}
            height={220}
            className="h-44 w-auto object-contain md:h-52"
          />
        </div>

        {/* Copy */}
        <div className="md:col-span-4">
          <p className="text-sm font-bold text-white/80">
            Nueva alianza
            <span className="mx-2 inline-flex items-center gap-2 align-middle">
              <BciWordmark size={28} />
              <MachBankWordmark size={20} />
              <LiderBciWordmark size={20} />
            </span>
          </p>
          <p className="mt-2 text-2xl font-black leading-tight md:text-3xl">
            Aterrizaron las membresías{" "}
            <span className="font-black tracking-wide text-[#E17D46]">Travel Up</span>
          </p>
          <button
            type="button"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0118D8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#000FAA]"
          >
            Conocer beneficios
            <ArrowRightCircle size={18} />
          </button>
        </div>

        {/* Right side benefits */}
        <div className="md:col-span-5">
          <p className="text-base font-medium md:text-lg">
            Desbloquea <strong>beneficios únicos</strong> para tus viajes
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div className="rounded-lg border border-[#0118D8]/40 bg-white/5 p-3 text-xs leading-snug">
              <p className="text-white/90">
                Sacando tu tarjeta aquí obtienes un{" "}
                <span className="text-2xl font-black text-white">100%</span>{" "}
                de cashback en la compra tu Membresía Equipaje
              </p>
            </div>
            <div className="flex flex-col justify-center gap-2">
              <a
                href="#"
                className="inline-flex items-center justify-between gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-[#111111] transition-colors hover:bg-[#f0f3f7]"
              >
                <span className="inline-flex items-center gap-2">
                  Saca tu tarjeta <MachBankWordmark size={16} />
                </span>
                <ChevronRight size={16} />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-between gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-[#111111] transition-colors hover:bg-[#f0f3f7]"
              >
                <span className="inline-flex items-center gap-2">
                  Saca tu tarjeta <BciWordmark size={20} />
                </span>
                <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AllYouCanFlyBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
      <div className="grid grid-cols-1 items-stretch gap-0 md:grid-cols-12">
        <div className="relative px-6 py-8 md:col-span-7 md:px-10 md:py-10">
          <span className="inline-block rounded-md bg-[#E17D46] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#111111]">
            Nueva membresía
          </span>
          <Image
            src={ASSETS.highlights.aycfFull}
            alt="All You Can Fly"
            width={300}
            height={120}
            className="mt-4 h-20 w-auto object-contain md:h-24"
            priority={false}
          />
          <p className="mt-3 text-xl font-medium text-[#111111] md:text-2xl">
            Descubre una nueva forma de recorrer Sudamérica
          </p>
          <p className="text-2xl font-black text-[#111111] md:text-3xl">
            ¡Paga 1 sola vez y vuela todo el año!
          </p>
          <button
            type="button"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0118D8] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#000FAA]"
          >
            ¡Suscribirme!
            <ArrowRightCircle size={18} />
          </button>
        </div>
        <div className="relative min-h-[200px] md:col-span-5">
          <Image
            src={ASSETS.highlights.buscadorSmart}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-white to-transparent md:block"
          />
        </div>
      </div>
    </div>
  );
}

function BottomCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <article className="group relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F2F2F2]">
        <div className="grid grid-cols-2 items-stretch">
          <div className="p-6 md:p-7">
            <p className="text-2xl font-black text-[#111111] md:text-[28px]">
              Encuentra tu
              <br />
              <span className="text-[#0118D8]">Destino Favorito</span>
            </p>
            <p className="mt-2 text-sm text-[#111111]/80">
              al Mejor Precio
            </p>
            <button
              type="button"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#000000]"
            >
              Explorar
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="relative min-h-[180px]">
            <Image
              src={ASSETS.destinations.mendoza}
              alt="Destino Mendoza"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
        </div>
      </article>

      <article className="group relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
        <div className="grid grid-cols-2 items-stretch">
          <div className="p-6 md:p-7">
            <p className="text-2xl font-black text-[#111111] md:text-[28px]">
              Explora nuestros
              <br />
              <span className="text-[#0118D8]">Beneficios</span>
            </p>
            <p className="mt-2 text-sm text-[#111111]/80">Exclusivos para ti</p>
            <button
              type="button"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#000000]"
            >
              Ver beneficios
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="relative">
            <Image
              src={ASSETS.highlights.bancoEstado}
              alt="BancoEstado"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
