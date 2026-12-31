export interface LadiGiftPackage {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  tag: string;
  subtitle: string;
  nfc: boolean;
  qtyIncluded: number;
  summary: string;
  specs: string[];
  tone: "yellow" | "blue" | "cream";
}

export const ladiGiftPackages: LadiGiftPackage[] = [
  {
    id: "jejak-scan",
    name: "Jejak Scan",
    price: 9000,
    priceLabel: "Rp 9.000",
    tag: "Mulai dari",
    subtitle: "Ekonomis untuk kado teman",
    nfc: false,
    qtyIncluded: 1,
    summary: "Ganci akrilik foto dua sisi dengan scan QR dan kemasan rapi.",
    specs: [
      "Ganci akrilik foto dua sisi",
      "Plastik kemasan rapi",
      "Scan QR menuju halaman ucapan",
      "Hemat & praktis",
    ],
    tone: "yellow",
  },
  {
    id: "kembar-jejak",
    name: "Kembar Jejak",
    price: 16000,
    priceLabel: "Rp 16.000",
    tag: "POPULAR",
    subtitle: "Paket Jejak lebih hemat berdua",
    nfc: false,
    qtyIncluded: 2,
    summary: "Dapat 2 ganci foto akrilik dengan bebas custom foto masing-masing.",
    specs: [
      "Dapat 2 ganci foto akrilik",
      "Bebas custom foto masing-masing",
      "1 halaman ucapan bersama (QR)",
      "Paket hemat berdua",
    ],
    tone: "blue",
  },
  {
    id: "sentuh-cerita",
    name: "Sentuh Cerita",
    price: 18000,
    priceLabel: "Rp 18.000",
    tag: "REKOMENDASI",
    subtitle: "Tap NFC, Scan QR & Voice Note",
    nfc: true,
    qtyIncluded: 2,
    summary: "Dapat 2 ganci foto akrilik dengan halaman ucapan, voice note, dan foto.",
    specs: [
      "Dapat 2 ganci foto akrilik",
      "Halaman ucapan + voice note + foto",
      "Tinggal tap NFC atau scan QR",
      "Kemasan card & foil hologram",
    ],
    tone: "cream",
  },
];

export interface GreetingStyle {
  id: "simple" | "voicenote" | "spesial";
  name: string;
  label: string;
  desc: string;
  demoPath: string;
}

export const greetingStyles: GreetingStyle[] = [
  {
    id: "simple",
    name: "Ucapan + Foto",
    label: "Tipe 1 · Simpel",
    desc: "Foto utama, satu pesan hangat, dan tombol balas langsung ke WhatsApp. Ringan dibuka di HP mana pun.",
    demoPath: "/ladigift/demo/simple",
  },
  {
    id: "voicenote",
    name: "Ucapan + Voice Note",
    label: "Tipe 2 · Audio",
    desc: "Sama simpelnya dengan Tipe 1, ditambah pemutar voice note atau rekaman suara singkat Anda.",
    demoPath: "/ladigift/demo/voicenote",
  },
  {
    id: "spesial",
    name: "Edisi Spesial",
    label: "Tipe 3 · Desain Lebih Kaya",
    desc: "Tampilan editorial putih, biru Ladi, dan aksen kuning dengan foto utama, beberapa paragraf cerita, kutipan, dan pemutar suara.",
    demoPath: "/ladigift/demo/spesial",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
