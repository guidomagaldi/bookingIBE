"use client";

import { useState } from "react";
import {
  CalendarIcon,
  CarIcon,
  CheckInIcon,
  ChevronDown,
  FlightIcon,
  HotelIcon,
  ManageIcon,
  MapPinIcon,
  StatusIcon,
  UsersIcon,
} from "@/components/icons";

type PrimaryTab = "vuelos" | "administra" | "checkin" | "estado";
type ProductTab = "vuelos" | "hoteles" | "traslado";

const PRIMARY_TABS: { key: PrimaryTab; label: string; Icon: typeof FlightIcon }[] = [
  { key: "vuelos", label: "Vuelos", Icon: FlightIcon },
  { key: "administra", label: "Administra tu vuelo", Icon: ManageIcon },
  { key: "checkin", label: "Check-in", Icon: CheckInIcon },
  { key: "estado", label: "Estado del vuelo", Icon: StatusIcon },
];

const PRODUCT_TABS: { key: ProductTab; label: string; Icon: typeof FlightIcon }[] = [
  { key: "vuelos", label: "Vuelos", Icon: FlightIcon },
  { key: "hoteles", label: "Hoteles", Icon: HotelIcon },
  { key: "traslado", label: "Traslado", Icon: CarIcon },
];

export function BookingWidget() {
  const [primary, setPrimary] = useState<PrimaryTab>("vuelos");
  const [product, setProduct] = useState<ProductTab>("vuelos");
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("roundtrip");

  return (
    <div className="container-jetsmart relative z-20 -mt-14 md:-mt-12">
      <div className="overflow-hidden rounded-t-2xl bg-white shadow-[0_8px_28px_rgba(15,32,55,0.18)]">
        {/* Primary tabs */}
        <div className="flex flex-wrap items-end gap-1 border-b border-[#E5E5E5] bg-white px-2 pt-2 md:pl-4">
          {PRIMARY_TABS.map(({ key, label, Icon }) => {
            const active = primary === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPrimary(key)}
                className={[
                  "relative flex items-center gap-2 rounded-t-md px-4 py-3 text-sm md:text-[15px] font-bold transition-colors",
                  active
                    ? "text-[#111111] after:absolute after:inset-x-2 after:bottom-0 after:h-1 after:rounded-full after:bg-[#E17D46]"
                    : "text-[#111111]/70 hover:text-[#111111]",
                ].join(" ")}
              >
                <Icon size={18} />
                {label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="px-4 pb-6 pt-5 md:px-8 md:pb-8 md:pt-6">
          {/* Product chips */}
          <div className="mb-5 flex flex-wrap gap-2">
            {PRODUCT_TABS.map(({ key, label, Icon }) => {
              const active = product === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setProduct(key)}
                  className={[
                    "inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-colors",
                    active
                      ? "bg-[#0118D8] text-white shadow-sm"
                      : "bg-[#F2F2F2] text-[#111111] hover:bg-[#E0E7EF]",
                  ].join(" ")}
                >
                  <Icon size={16} />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Trip-type radios */}
          <div className="mb-4 flex items-center gap-6 text-sm font-medium text-[#111111]">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="trip"
                checked={tripType === "oneway"}
                onChange={() => setTripType("oneway")}
                className="h-4 w-4 accent-[#0118D8]"
              />
              Solo ida
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="trip"
                checked={tripType === "roundtrip"}
                onChange={() => setTripType("roundtrip")}
                className="h-4 w-4 accent-[#0118D8]"
              />
              Ida y vuelta
            </label>
          </div>

          {/* Form grid */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <Field icon={<MapPinIcon size={18} />} label="Origen" placeholder="Ciudad, país o aeropuerto" className="md:col-span-3" />
            <Field icon={<MapPinIcon size={18} />} label="Destino" placeholder="Ciudad, país o aeropuerto" className="md:col-span-3" />
            <Field icon={<CalendarIcon size={18} />} label="Fecha de ida" placeholder="Selecciona una fecha" className="md:col-span-2" />
            <Field
              icon={<CalendarIcon size={18} />}
              label="Fecha de vuelta"
              placeholder="Selecciona una fecha"
              disabled={tripType === "oneway"}
              className="md:col-span-2"
            />
            <Field icon={<UsersIcon size={18} />} label="Pasajeros" placeholder="1 pasajero" trailing={<ChevronDown size={16} />} className="md:col-span-2" />
          </div>

          <div className="mt-5 flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
            <p className="text-xs text-[#636363]">
              Aplican <a href="#" className="text-[#0118D8] underline">términos y condiciones</a>.
            </p>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E14632] px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#B83626]"
            >
              Buscar Vuelos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  icon,
  label,
  placeholder,
  className,
  disabled,
  trailing,
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  className?: string;
  disabled?: boolean;
  trailing?: React.ReactNode;
}) {
  return (
    <label
      className={[
        "group flex h-14 cursor-text items-center gap-2 rounded-md border border-[#C1C1C1] bg-white px-3 transition-colors hover:border-[#0118D8]",
        disabled && "opacity-50",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="text-[#0118D8]">{icon}</span>
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[11px] font-bold uppercase tracking-wide text-[#111111]/70">{label}</span>
        <span className="text-sm text-[#A1A1A1]">{placeholder}</span>
      </span>
      {trailing && <span className="ml-auto text-[#111111]/60">{trailing}</span>}
    </label>
  );
}
