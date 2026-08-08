import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import QueueTracker from "@/components/QueueTracker";
import Reveal from "@/components/Reveal";

const hizmetler = [
  {
    title: "Kombi Montajı",
    desc: "Yeni kurulum ve eski cihaz değişiminde standartlara uygun, temiz işçilik.",
    href: "/fiyatlar/kombi-montaji",
  },
  {
    title: "Doğalgaz Tesisatı",
    desc: "Ev ve işyerleri için hat çekimi, bağlantı ve güvenli basınç testleri.",
    href: "/fiyatlar/dogalgaz-tesisati",
  },
  {
    title: "Bakım & Onarım",
    desc: "Periyodik bakım, arıza tespiti ve hızlı müdahale ile kesintisiz ısınma.",
    href: "/fiyatlar/bakim-onarim",
  },
  {
    title: "Petek & Radyatör",
    desc: "Isıtma sistemi yenileme, dengeleme ve verimlilik düzenlemeleri.",
    href: "/fiyatlar/petek-radyator",
  },
];

const nedenler = [
  {
    title: "Sertifikalı ekip",
    desc: "Doğalgaz ve kombi işlerinde deneyimli, belgeli teknisyenler.",
  },
  {
    title: "Planlı randevu",
    desc: "Talebiniz kuyruğa alınır; sıranız netleşince sizi ararız.",
  },
  {
    title: "Güvenilir malzeme",
    desc: "Onaylı marka cihaz ve tesisat ürünleriyle uzun ömürlü çözümler.",
  },
  {
    title: "Şeffaf süreç",
    desc: "İş öncesi net bilgilendirme, iş sonrası destek.",
  },
];

const galeri = [
  {
    src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=80",
    alt: "Teknik bakım çalışması",
    label: "Bakım",
  },
  {
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1400&q=80",
    alt: "Tesisat işçiliği",
    label: "Tesisat",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80",
    alt: "Isıtma sistemi",
    label: "Isıtma",
  },
  {
    src: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1400&q=80",
    alt: "Profesyonel montaj",
    label: "Montaj",
  },
];

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="relative flex min-h-[100svh] items-end overflow-hidden grain">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=2400&q=80"
              alt="Sıcak aydınlatmalı modern yaşam alanı"
              fill
              priority
              className="object-cover animate-slow-zoom"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-24 lg:px-12 lg:pb-32">
            <div className="mb-8 h-px w-16 origin-left animate-draw-line bg-flame" />
            <p className="animate-fade-up font-display text-[clamp(3rem,12vw,7.5rem)] font-bold leading-[0.9] tracking-tight text-white">
              Trakya
              <br />
              Yarımada Isı
            </p>
            <h1 className="animate-fade-up mt-8 max-w-lg font-display text-2xl font-medium leading-snug text-white/95 sm:text-3xl [animation-delay:120ms]">
              Evinizin ısısını güvenle kuruyoruz.
            </h1>
            <p className="animate-fade-up mt-4 max-w-md text-base leading-relaxed text-white/65 sm:text-lg [animation-delay:220ms]">
              Doğalgaz tesisatı ve kombi montajında Trakya’da yanınızdayız.
            </p>
            <div className="animate-fade-up mt-10 flex flex-wrap gap-3 [animation-delay:340ms]">
              <a
                href="#iletisim"
                className="bg-flame px-8 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-flame-soft"
              >
                Randevu Al
              </a>
              <a
                href="#yaptiklarimiz"
                className="border border-white/30 px-8 py-4 text-sm font-semibold tracking-wide text-white transition hover:border-white hover:bg-white/10"
              >
                Hizmetler & Fiyatlar
              </a>
            </div>
          </div>
        </section>

        {/* Hakkımızda */}
        <section id="hakkimizda" className="section-pad grain bg-mist">
          <div className="mx-auto grid max-w-7xl items-end gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-flame">
                Hakkımızda
              </p>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl text-balance">
                Isıtmayı iş değil, sorumluluk olarak görüyoruz.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
              <p className="text-lg leading-relaxed text-ink-muted sm:text-xl">
                Trakya Yarımada Isı; kombi montajı, doğalgaz tesisatı ve ısıtma
                sistemlerinde standartlara uygun, temiz ve takip edilebilir hizmet
                sunar. Talebinizi iletin — ekibimiz sizi arayıp randevunuzu
                planlasın.
              </p>
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/10 pt-10">
                {[
                  { n: "10+", l: "Yıl" },
                  { n: "500+", l: "Proje" },
                  { n: "7/24", l: "Destek" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                      {s.n}
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ink-muted">
                      {s.l}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Galeri */}
        <section id="galeri" className="bg-ink">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 pt-20 sm:px-8 lg:px-12">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-flame-soft">
                Galeri
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
                Sahadaki işlerimiz
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4">
            {galeri.map((item, i) => (
              <figure
                key={item.label}
                className={`group relative overflow-hidden ${
                  i % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/4] lg:mt-12"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-1000 group-hover:scale-105"
                  sizes="(max-width:1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="font-display text-sm font-semibold tracking-wide text-white sm:text-base">
                    {item.label}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Hizmetler */}
        <section id="yaptiklarimiz" className="section-pad bg-white">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-flame">
                Yaptıklarımız
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Hizmet seçin, fiyatları görün
              </h2>
            </Reveal>

            <ul className="mt-16 border-t border-ink/10">
              {hizmetler.map((item, i) => (
                <li key={item.title} className="border-b border-ink/10">
                  <Reveal delay={i * 60}>
                    <Link
                      href={item.href}
                      className="group grid grid-cols-12 items-center gap-4 py-8 transition sm:py-10"
                    >
                      <span className="col-span-2 font-display text-sm font-semibold text-steel sm:col-span-1">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="col-span-10 sm:col-span-4">
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-ink transition duration-300 group-hover:text-flame sm:text-3xl">
                          {item.title}
                        </h3>
                      </div>
                      <p className="col-span-12 text-sm leading-relaxed text-ink-muted sm:col-span-5 sm:text-base">
                        {item.desc}
                      </p>
                      <span className="col-span-12 flex items-center gap-2 text-sm font-semibold text-flame sm:col-span-2 sm:justify-end">
                        <span className="transition group-hover:translate-x-1">
                          Fiyatlar
                        </span>
                        <span aria-hidden>→</span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Neden biz */}
        <section id="neden-biz" className="section-pad relative overflow-hidden bg-mist-deep grain">
          <div
            className="pointer-events-none absolute right-0 top-0 h-[28rem] w-[28rem] -translate-y-1/4 translate-x-1/4 rounded-full opacity-50"
            style={{
              background:
                "radial-gradient(circle, rgba(214,69,22,0.14) 0%, transparent 68%)",
            }}
          />
          <div className="relative mx-auto max-w-7xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-flame">
                Neden bizi tercih etmelisiniz?
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                Fark, detayda ve takipte
              </h2>
            </Reveal>
            <div className="mt-16 grid gap-x-16 gap-y-12 sm:grid-cols-2">
              {nedenler.map((item, i) => (
                <Reveal key={item.title} delay={i * 80}>
                  <div className="border-t border-ink/15 pt-6">
                    <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-base leading-relaxed text-ink-muted">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* İletişim */}
        <section id="iletisim" className="section-pad bg-white">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-flame">
                Bizimle iletişime geçin
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                Randevu talebi
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                Bilgilerinizi bırakın; talebiniz yönetim paneline düşer ve kuyruk
                sıranıza göre dönüş yapılır.
              </p>
              <dl className="mt-12 space-y-8 border-t border-ink/10 pt-10">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">
                    Bölge
                  </dt>
                  <dd className="mt-2 font-display text-xl text-ink">
                    Trakya — Tekirdağ ve çevre
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">
                    Telefon
                  </dt>
                  <dd className="mt-2 font-display text-xl text-ink">
                    İletişim numaranızı ekleyin
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">
                    E-posta
                  </dt>
                  <dd className="mt-2 font-display text-xl text-ink">
                    info@yarimadaisi.com
                  </dd>
                </div>
              </dl>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={100}>
              <div className="border border-ink/10 bg-mist p-6 sm:p-8 lg:p-10">
                <ContactForm />
                <QueueTracker />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
