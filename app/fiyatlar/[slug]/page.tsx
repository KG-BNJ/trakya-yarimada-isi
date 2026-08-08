import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import {
  getAllPricingSlugs,
  getPricingBySlug,
  pricingPages,
} from "@/lib/pricing";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPricingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPricingBySlug(slug);
  if (!page) return { title: "Fiyatlar | Trakya Yarımada Isı" };
  return {
    title: `${page.title} Fiyatları | Trakya Yarımada Isı`,
    description: page.description,
  };
}

export default async function PricingDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getPricingBySlug(slug);
  if (!page) notFound();

  const others = pricingPages.filter((p) => p.slug !== slug);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative flex min-h-[48vh] items-end overflow-hidden pt-20">
          <Image
            src={page.image}
            alt={page.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16">
            <Link
              href="/#yaptiklarimiz"
              className="text-sm font-medium text-white/65 transition hover:text-white"
            >
              ← Hizmetlere dön
            </Link>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-flame-soft">
              Fiyat listesi
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {page.title}
            </h1>
            <p className="mt-3 text-lg text-white/70">{page.subtitle}</p>
          </div>
        </section>

        <section className="bg-mist">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
            <p className="text-lg leading-relaxed text-ink-muted">
              {page.description}
            </p>

            <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
              {page.items.map((line) => (
                <li
                  key={line.label}
                  className="flex flex-wrap items-baseline justify-between gap-3 py-6"
                >
                  <span className="text-base text-ink-soft sm:text-lg">
                    {line.label}
                  </span>
                  <span className="font-display text-xl font-bold tracking-tight text-flame sm:text-2xl">
                    {line.range}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm leading-relaxed text-ink-muted">{page.note}</p>

            <div className="mt-12 flex flex-wrap gap-3">
              <Link
                href="/#iletisim"
                className="bg-flame px-8 py-4 text-sm font-semibold text-white transition hover:bg-flame-soft"
              >
                Randevu Al
              </Link>
              <Link
                href="/#yaptiklarimiz"
                className="border border-ink/20 px-8 py-4 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
              >
                Diğer hizmetler
              </Link>
            </div>

            {others.length > 0 && (
              <div className="mt-20 border-t border-ink/10 pt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">
                  Diğer fiyat listeleri
                </p>
                <ul className="mt-5 space-y-3">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/fiyatlar/${o.slug}`}
                        className="group flex items-center justify-between border-b border-ink/10 py-3 font-display text-lg text-ink transition hover:text-flame"
                      >
                        <span>{o.title}</span>
                        <span className="text-flame transition group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
