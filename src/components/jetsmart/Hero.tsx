import Image from "next/image";
import { ArrowRightCircle, ChevronLeft, ChevronRight } from "@/components/icons";
import { ASSETS } from "@/lib/assets";

export function Hero() {
  return (
    <section id="carousel" className="relative overflow-hidden">
      {/* Background — Flyware case hero (commercial aircraft + blueprint) */}
      <div className="relative h-[440px] md:h-[560px] lg:h-[620px] w-full bg-[#0d1f3d]">
        <Image
          src={ASSETS.flywareCaseHero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Darken left side so headline reads cleanly */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#092C58]/85 via-[#092C58]/40 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[#092C58]/75 via-transparent to-transparent"
        />

        {/* Promotional headline */}
        <div className="container-jetsmart relative z-10 flex h-full items-center">
          <div className="grid w-full grid-cols-1 lg:grid-cols-12">
            <div className="hidden lg:col-span-7 lg:flex lg:items-center">
              <div className="rounded-md border-2 border-white/90 px-7 py-5 text-white shadow-lg backdrop-blur-[2px]">
                <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/80">Que</p>
                <h1 className="!text-white text-5xl font-black uppercase leading-[1.05] tracking-tight md:text-6xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                  Los Viajes
                </h1>
                <p className="mt-1 text-right text-base italic tracking-wide text-white/90">
                  te acompañen
                </p>
              </div>
            </div>

            {/* Offer card */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <OfferCard />
            </div>
          </div>
        </div>

        {/* Carousel arrows */}
        <button
          type="button"
          aria-label="Slide anterior"
          className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 md:inline-flex"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          aria-label="Siguiente slide"
          className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 md:inline-flex"
        >
          <ChevronRight size={22} />
        </button>

        {/* Validity strip */}
        <div className="absolute bottom-0 left-0 z-10 hidden w-full md:block">
          <p className="container-jetsmart pb-3 pt-2 text-xs font-medium text-white/80">
            Promoción válida hasta las 09:00 CL del 08/05/2026.
          </p>
        </div>
      </div>
    </section>
  );
}

function OfferCard() {
  return (
    <div className="relative max-w-[420px] rounded-2xl bg-white p-5 shadow-2xl">
      <div className="absolute -top-3 left-6 rounded-md bg-[#E14632] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white">
        Hasta
      </div>

      <div className="grid grid-cols-2 overflow-hidden rounded-lg">
        <div className="bg-[#E14632] p-5 text-white">
          <p className="text-[64px] font-black leading-none">
            40<span className="text-3xl align-top">%</span>
          </p>
          <p className="mt-1 text-xs font-bold uppercase tracking-wider">Dto.</p>
          <p className="mt-2 text-[11px] font-bold uppercase">En vuelos<br />nacionales</p>
        </div>
        <div className="bg-[#0118D8] p-5 text-white">
          <p className="text-[64px] font-black leading-none">
            35<span className="text-3xl align-top">%</span>
          </p>
          <p className="mt-1 text-xs font-bold uppercase tracking-wider">Dto.</p>
          <p className="mt-2 text-[11px] font-bold uppercase">En vuelos<br />internacionales</p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <p className="text-xs font-medium text-[#111111]">
          Ingresando el<br />código promocional
        </p>
        <span className="inline-flex h-9 items-center justify-center rounded-full border-2 border-[#111111] px-4 text-base font-black tracking-wider text-[#111111]">
          MAY4
        </span>
      </div>

      <p className="mt-3 inline-block rounded-full border border-[#111111]/40 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#111111]">
        Vuela desde el 26/05/2026 al 19/11/2026
      </p>

      <div className="mt-4">
        <a
          href="#"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E14632] px-6 py-3 text-base font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#B83626]"
        >
          Compra AQUÍ
          <ArrowRightCircle size={20} />
        </a>
      </div>
    </div>
  );
}
