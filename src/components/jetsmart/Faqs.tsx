import { BoardingPassIcon, CheckInIcon, ChevronDown, PawIcon } from "@/components/icons";

const ITEMS = [
  {
    Icon: CheckInIcon,
    title: "HAZ TU CHECK IN",
    description:
      "Desde 72 horas antes de tu vuelo, entra a nuestra web y confirma tu viaje. Ahorra el costo adicional de hacerlo en el aeropuerto.",
    linkLabel: "¿Qué es el Check-In?",
  },
  {
    Icon: PawIcon,
    title: "CÓMO LLEVAR TU MASCOTA A BORDO",
    description:
      "¡No dejes a tu mascota en casa y llévala contigo a donde vayas!",
    linkLabel: "Conoce los requisitos",
  },
  {
    Icon: BoardingPassIcon,
    title: "RECIBE TU TARJETA DE EMBARQUE",
    description:
      "Te enviamos la tarjeta por correo electrónico. Preséntala con tu teléfono o imprímela en casa.",
    linkLabel: "Tarjeta de embarque",
  },
];

export function Faqs() {
  return (
    <section id="faqs" className="border-y border-[#E5E5E5] bg-white">
      <div className="container-jetsmart py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {ITEMS.map(({ Icon, title, description, linkLabel }) => (
            <div key={title} className="flex flex-col">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#0118D8] text-white">
                <Icon size={24} />
              </span>
              <h3 className="mt-4 text-base font-black uppercase tracking-wide text-[#111111]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#636363]">
                {description}
              </p>
              <a
                href="#"
                className="mt-3 self-start text-sm font-medium text-[#111111] underline decoration-[#111111]/40 underline-offset-2 hover:text-[#0118D8]"
              >
                {linkLabel}
              </a>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#0118D8]"
          >
            Ver más <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
