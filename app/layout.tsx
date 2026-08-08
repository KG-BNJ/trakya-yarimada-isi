import type { Metadata } from "next";
import { Sora, Syne } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sora",
});

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  variable: "--font-syne",
});

export const metadata: Metadata = {
  title: "Trakya Yarımada Isı | Doğalgaz & Kombi",
  description:
    "Trakya’da doğalgaz tesisatı, kombi montajı ve ısıtma sistemleri. Güvenilir işçilik, net randevu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${sora.variable} ${syne.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
