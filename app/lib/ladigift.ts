export interface LadiGiftPackage {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  tag: string;
  nfc: boolean;
  qtyIncluded: number;
  summary: string;
  specs: string[];
}

export const ladiGiftPackages: LadiGiftPackage[] = [
  {
    id: "jejak-scan",
    name: "Jejak Scan",
    price: 8000,
    priceLabel: "Rp 8.000",
    tag: "QR Saja",
    nfc: false,
    qtyIncluded: 1,
    summary: "1 ganci akrilik dua sisi dengan scan QR dan kemasan ziplock hologram polos.",
    specs: [
      "1 gantungan kunci akrilik Arc Rectangle (4 x 5,5 cm)",
      "Sisi depan foto personal, sisi belakang desain QR",
      "Tanpa chip NFC",
      "Plastik klip ziplock hologram polos (9 x 12 cm)",
    ],
  },
  {
    id: "kembar-jejak",
    name: "Kembar Jejak",
    price: 14000,
    priceLabel: "Rp 14.000",
    tag: "2 Pcs · Couple",
    nfc: false,
    qtyIncluded: 2,
    summary: "2 ganci akrilik dengan 1 halaman ucapan bersama via scan QR.",
    specs: [
      "2 gantungan kunci akrilik dua sisi",
      "1 halaman ucapan bersama (scan QR)",
      "Tanpa chip NFC",
      "Cocok untuk pasangan atau sahabat dekat",
    ],
  },
  {
    id: "sentuh-cerita",
    name: "Sentuh Cerita",
    price: 17000,
    priceLabel: "Rp 17.000",
    tag: "QR + NFC",
    nfc: true,
    qtyIncluded: 1,
    summary: "1 ganci akrilik lengkap dengan scan QR, tap NFC, dan kemasan rapi.",
    specs: [
      "1 gantungan kunci akrilik dua sisi",
      "Scan QR + chip NFC NTAG213/215",
      "Cukup tempel HP ke ganci untuk membuka ucapan",
      "Kemasan rapi siap diberikan",
    ],
  },
  {
    id: "kapsul-kenangan",
    name: "Kapsul Kenangan",
    price: 22000,
    priceLabel: "Rp 22.000",
    tag: "QR + NFC · Kado",
    nfc: true,
    qtyIncluded: 1,
    summary: "1 ganci akrilik QR & tap NFC lengkap dengan kemasan kado.",
    specs: [
      "1 gantungan kunci akrilik dua sisi",
      "Scan QR + chip NFC NTAG213/215",
      "Kemasan kado siap serah terima",
      "Bisa pakai desain halaman ucapan edisi spesial",
    ],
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
