export interface ReadyMadeProduct {
  slug: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  demoUrl: string;
  features: string[];
  deliveryOptions: Array<{
    id: string;
    label: string;
    desc: string;
  }>;
}

// shortcut: inline catalog, move to DB/API when ready-made products exceed 5 items
export const readyMadeProducts: ReadyMadeProduct[] = [
  {
    slug: "osishub",
    category: "Organisasi & Sekolah",
    name: "OSISHub",
    tagline: "Dashboard & sistem manajemen OSIS-MPR siap pakai",
    description:
      "Aplikasi web yang sudah jadi untuk mengelola program kerja, struktur sekbid, kedisiplinan, anggota, hingga keuangan OSIS. Bisa langsung dicoba lewat live demo sebelum memesan.",
    image: "/images/products/osishub.jpg",
    imageAlt: "Tampilan dashboard proker OSISHub dengan grafik status dan papan kanban",
    demoUrl: "https://osishub.layanandigital.id",
    features: [
      "Dashboard Proker dengan grafik status dan papan kanban",
      "Struktur & Sekbid, aspirasi anggota, notulen, dan live event",
      "Jadwal, absensi disiplin, dan catatan pelanggaran",
      "Database anggota, keuangan OSIS, dan data master",
    ],
    deliveryOptions: [
      {
        id: "terima_beres",
        label: "Terima Beres (Setup & Online)",
        desc: "Tim Ladi bantu pasang ke domain sekolah, ganti logo/nama OSIS, sampai siap dipakai.",
      },
      {
        id: "source_code",
        label: "Source Code Saja",
        desc: "Anda menerima file proyek beserta panduan instalasi untuk dipasang sendiri.",
      },
      {
        id: "terima_beres_kustom",
        label: "Terima Beres + Kustomisasi Fitur",
        desc: "Dipasangkan sampai online plus penyesuaian tampilan atau fitur tambahan sesuai kebutuhan.",
      },
    ],
  },
];

export function getReadyMadeProduct(slug: string): ReadyMadeProduct | undefined {
  return readyMadeProducts.find((p) => p.slug === slug);
}
