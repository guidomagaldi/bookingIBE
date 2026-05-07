import { ArrowRightCircle } from "@/components/icons";

export function Topbar() {
  return (
    <div
      id="topbar"
      className="w-full border-b border-[#E14632]/30"
      style={{ backgroundColor: "#FBE9EC" }}
    >
      <div className="container-jetsmart flex items-center justify-between gap-4 py-3 text-[#E14632]">
        <p className="text-sm md:text-[15px] font-medium leading-snug">
          Nuestro Contact Center presenta alto flujo de llamadas, por lo que podrías experimentar mayores tiempos de espera. También puedes obtener ayuda
        </p>
        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#E14632] shadow-sm transition-colors hover:bg-[#fff5f6]"
        >
          AQUÍ
          <ArrowRightCircle size={18} />
        </a>
      </div>
    </div>
  );
}
