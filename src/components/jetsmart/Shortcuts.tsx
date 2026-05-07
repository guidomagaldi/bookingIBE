import {
  ChevronRight,
  GroupsIcon,
  InfoIcon,
  PlaneIcon,
  PopcornIcon,
} from "@/components/icons";

const TILES = [
  { label: "Grupos", Icon: GroupsIcon, href: "#" },
  { label: "Flyware 50", Icon: PlaneIcon, href: "#" },
  { label: "Entretención", Icon: PopcornIcon, href: "#" },
  { label: "Quienes Somos", Icon: InfoIcon, href: "#" },
];

export function Shortcuts() {
  return (
    <section id="shortcuts" className="container-jetsmart py-8">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {TILES.map(({ label, Icon, href }) => (
          <a
            key={label}
            href={href}
            className="group flex items-center justify-between gap-4 rounded-xl border border-[#E5E5E5] bg-white px-5 py-4 transition-colors hover:border-[#0118D8] hover:shadow-sm"
          >
            <span className="inline-flex items-center gap-3 text-[#111111]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0118D8]/40 text-[#0118D8]">
                <Icon size={20} />
              </span>
              <span className="text-base font-bold">{label}</span>
            </span>
            <ChevronRight size={18} className="text-[#111111]/60 transition-transform group-hover:translate-x-0.5" />
          </a>
        ))}
      </div>
    </section>
  );
}
