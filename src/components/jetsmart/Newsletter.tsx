"use client";

import { useState } from "react";
import { ArrowRightCircle, MegaphoneIcon } from "@/components/icons";

export function Newsletter() {
  const [email, setEmail] = useState("");
  return (
    <section id="register" className="bg-[#F2F2F2] py-10">
      <div className="container-jetsmart">
        <div className="rounded-2xl bg-[#111111] px-5 py-6 text-white shadow-md md:px-8 md:py-7">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col items-stretch gap-4 md:flex-row md:items-center"
          >
            <div className="flex shrink-0 items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/30 text-white">
                <MegaphoneIcon size={22} />
              </span>
              <p className="text-sm leading-tight md:text-base">
                ¡Sé el primero en conocer
                <br />
                <strong className="text-lg font-black md:text-xl">nuestros descuentos!</strong>
              </p>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Correo electrónico"
                className="h-12 w-full rounded-full bg-white px-5 text-sm text-[#111111] placeholder:text-[#A1A1A1] focus:outline-none focus:ring-2 focus:ring-[#0118D8]"
              />
              <p className="px-2 text-[11px] text-white/80">
                Ingresa tu mail y conoce primero nuestras ofertas.{" "}
                <a href="#" className="font-bold underline">
                  Política de Privacidad
                </a>
              </p>
            </div>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0118D8] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#000FAA]"
            >
              Suscríbete
              <ArrowRightCircle size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
