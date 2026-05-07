import Image from "next/image";
import { ASSETS } from "@/lib/assets";
import { ChevronRight, GlobeIcon } from "@/components/icons";

const CARDS = [
  {
    title: "Descubre nuestra alianza",
    description: "Flyware y American Airlines se unen para entregarte nuevos beneficios.",
    image: ASSETS.alianzas.descubre,
  },
  {
    title: "Acumulación de millas",
    description: "Obtén millas con tus vuelos y mejora tu experiencia de viaje.",
    image: ASSETS.alianzas.acumulacion,
  },
  {
    title: "Canje de millas",
    description: "Canjea tus millas AAdvantage® por vuelos de Flyware en Flyware.",
    image: ASSETS.alianzas.canje,
  },
];

export function Alianzas() {
  return (
    <section id="alianzas" className="container-jetsmart py-12">
      <div className="mb-6 flex items-center gap-3 border-l-4 border-[#0118D8] pl-3">
        <GlobeIcon size={26} className="text-[#0118D8]" />
        <h2 className="text-2xl font-black text-[#111111] md:text-[28px]">
          Explora más con la alianza Flyware y American Airlines
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CARDS.map((card) => (
          <article
            key={card.title}
            className="group overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={card.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-black text-[#111111]">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#636363]">
                {card.description}
              </p>
              <a
                href="#"
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#0118D8] hover:text-[#000FAA]"
              >
                Ver más <ChevronRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
