"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#galeri", label: "Galeri" },
  { href: "#yaptiklarimiz", label: "Hizmetler" },
  { href: "#neden-biz", label: "Neden Biz" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-ink/10 bg-mist/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <a href="#" className="relative z-10">
          <span
            className={`font-display text-lg font-bold tracking-tight transition-colors sm:text-xl ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            Trakya Yarımada Isı
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition ${
                scrolled
                  ? "text-ink-muted hover:text-ink"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#iletisim"
            className="bg-flame px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-flame-soft"
          >
            Randevu Al
          </a>
        </nav>

        <button
          type="button"
          className={`relative z-10 p-2 md:hidden ${scrolled ? "text-ink" : "text-white"}`}
          onClick={() => setOpen(!open)}
          aria-label="Menü"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          className={`border-t px-5 py-5 md:hidden ${
            scrolled
              ? "border-ink/10 bg-mist"
              : "border-white/10 bg-ink/95 backdrop-blur-md"
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`block py-2.5 ${scrolled ? "text-ink-soft" : "text-white/85"}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#iletisim"
            className="mt-3 inline-block bg-flame px-5 py-2.5 text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Randevu Al
          </a>
        </nav>
      )}
    </header>
  );
}
