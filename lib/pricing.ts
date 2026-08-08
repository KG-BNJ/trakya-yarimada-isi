export interface PriceLine {
  label: string;
  range: string;
}

export interface PricingPage {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  note: string;
  image: string;
  items: PriceLine[];
}

export const pricingPages: PricingPage[] = [
  {
    slug: "kombi-montaji",
    title: "Kombi Montajı",
    subtitle: "İşçilik & kurulum",
    description:
      "Yeni kurulum ve eski cihaz değişiminde standartlara uygun, temiz işçilik.",
    note: "2026 piyasa ortalaması — cihaz hariç. Keşif sonrası kesin fiyat verilir.",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=2000&q=80",
    items: [
      { label: "Standart montaj (sök-tak)", range: "5.000 – 10.500 TL" },
      { label: "Montaj + baca / bağlantı paketi", range: "12.000 – 22.000 TL" },
      { label: "Eski kombi sökümü", range: "1.050 – 2.000 TL" },
      { label: "Tesisat bağlantısı (ek)", range: "1.300 – 2.600 TL" },
      { label: "Baca montajı (ek)", range: "2.000 – 3.300 TL" },
    ],
  },
  {
    slug: "dogalgaz-tesisati",
    title: "Doğalgaz Tesisatı",
    subtitle: "İç hat & proje",
    description:
      "Ev ve işyerleri için hat çekimi, bağlantı ve güvenli basınç testleri.",
    note: "Standart daire için 2026 tahmini aralık. Metrekare ve malzeme kalitesi etkili.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=2000&q=80",
    items: [
      { label: "Boru & bağlantı malzemesi", range: "50.000 – 70.000 TL" },
      { label: "İşçilik & montaj", range: "30.000 – 55.000 TL" },
      { label: "Proje & resmi işlemler", range: "8.000 – 27.000 TL" },
      { label: "Toplam iç tesisat (cihaz hariç)", range: "95.000 – 160.000 TL" },
    ],
  },
  {
    slug: "bakim-onarim",
    title: "Bakım & Onarım",
    subtitle: "Periyodik servis",
    description:
      "Periyodik bakım, arıza tespiti ve hızlı müdahale ile kesintisiz ısınma.",
    note: "2026 ortalama bakım ücretleri. Kapsam ve kombi tipine göre değişir.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2000&q=80",
    items: [
      { label: "Standart bakım", range: "1.200 – 1.450 TL" },
      { label: "Yoğuşmalı sistem bakımı", range: "1.450 – 1.750 TL" },
      { label: "Detaylı güvenlik bakımı", range: "1.750 – 2.100 TL" },
      { label: "Yıllık bakım (ortalama)", range: "~2.500 TL" },
    ],
  },
  {
    slug: "petek-radyator",
    title: "Petek & Radyatör",
    subtitle: "Isıtma sistemi",
    description:
      "Isıtma sistemi yenileme, dengeleme ve verimlilik düzenlemeleri.",
    note: "Cihaz + tesisat dahil tipik paket. Marka ve daire büyüklüğüne göre değişir.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2000&q=80",
    items: [
      { label: "Petek / radyatör seti", range: "35.000 – 60.000 TL" },
      { label: "Kalorifer tesisatı yenileme", range: "45.000 – 70.000 TL" },
      { label: "Yoğuşmalı kombi cihazı", range: "45.000 – 95.000 TL" },
      { label: "Tam kurulum toplamı (yaklaşık)", range: "160.000 – 240.000 TL" },
    ],
  },
];

export function getPricingBySlug(slug: string): PricingPage | undefined {
  return pricingPages.find((p) => p.slug === slug);
}

export function getAllPricingSlugs(): string[] {
  return pricingPages.map((p) => p.slug);
}
