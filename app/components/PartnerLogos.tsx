const standards = [
  "Google Business",
  "WhatsApp Bisnis",
  "Pembayaran QRIS",
  "Next.js",
  "Keamanan SSL",
  "Domain Resmi",
];

export default function PartnerLogos() {
  return (
    <section className="py-10 bg-[#f8fafc] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 shrink-0">
          Standar yang kami pakai
        </p>

        <ul className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2 text-sm font-semibold text-slate-700">
          {standards.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
