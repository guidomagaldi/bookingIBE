import { ChatPenguinIcon } from "@/components/icons";

export function Chatbot() {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      <div className="rounded-2xl bg-white px-4 py-2 text-sm font-bold text-[#111111] shadow-lg ring-1 ring-black/5">
        ¿Tienes alguna duda? <span aria-hidden>🙂</span>
      </div>
      <button
        type="button"
        aria-label="Chat de ayuda"
        className="pointer-events-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-white p-1 shadow-xl ring-1 ring-black/5 transition-transform hover:scale-105"
      >
        <ChatPenguinIcon size={56} />
        <span className="absolute bottom-1 right-1 h-3 w-3 rounded-full border-2 border-white bg-[#22c55e]" />
      </button>
    </div>
  );
}
