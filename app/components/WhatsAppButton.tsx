import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const waLink =
    "https://wa.me/6282112477119?text=Halo+Ladi%2C+saya+ingin+konsultasi+kehadiran+digital+untuk+bisnis+saya.";

  return (
    <aside aria-label="Kanal WhatsApp Langsung" className="fixed bottom-5 right-5 z-40">
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Konsultan Ladi via WhatsApp"
        className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-sm shadow-md transition-colors"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>Chat WA</span>
      </a>
    </aside>
  );
}
