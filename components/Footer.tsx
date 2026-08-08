import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(214,69,22,0.35) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <p className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Trakya Yarımada Isı
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/50 sm:text-base">
              Doğalgaz tesisatı, kombi montajı ve ısıtma çözümleri — Trakya genelinde
              güvenilir işçilik.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-8">
            <Link href="/#yaptiklarimiz" className="text-white/55 transition hover:text-flame-soft">
              Hizmetler
            </Link>
            <Link href="/#iletisim" className="text-white/55 transition hover:text-flame-soft">
              Randevu
            </Link>
            <p className="text-white/35">© {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
