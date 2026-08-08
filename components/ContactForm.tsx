"use client";

import { useState } from "react";

const hizmetTurleri = [
  "Kombi Montajı",
  "Kombi Bakım & Onarım",
  "Doğalgaz Tesisatı",
  "Petek & Isıtma Sistemi",
  "Diğer",
];

interface QueueSuccess {
  position: number;
  total: number;
  ticketCode: string;
}

const fieldClass =
  "w-full border border-ink/15 bg-white px-4 py-3.5 text-ink outline-none transition placeholder:text-ink-muted/50 focus:border-flame";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [queueInfo, setQueueInfo] = useState<QueueSuccess | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    setQueueInfo(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ad: formData.get("ad"),
          soyad: formData.get("soyad"),
          telefon: formData.get("telefon"),
          konum: formData.get("konum"),
          hizmetTuru: formData.get("hizmetTuru"),
          tercihEdilenTarih: formData.get("tercihEdilenTarih"),
          mesaj: formData.get("mesaj"),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Bir hata oluştu.");
        return;
      }

      setSuccess(true);
      if (data.queue) {
        setQueueInfo(data.queue);
      }
      form.reset();
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ad" className="mb-1.5 block text-sm font-medium text-ink-soft">
            Ad *
          </label>
          <input id="ad" name="ad" required className={fieldClass} placeholder="Adınız" />
        </div>
        <div>
          <label htmlFor="soyad" className="mb-1.5 block text-sm font-medium text-ink-soft">
            Soyad *
          </label>
          <input id="soyad" name="soyad" required className={fieldClass} placeholder="Soyadınız" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="telefon" className="mb-1.5 block text-sm font-medium text-ink-soft">
            Telefon *
          </label>
          <input
            id="telefon"
            name="telefon"
            type="tel"
            required
            className={fieldClass}
            placeholder="05XX XXX XX XX"
          />
        </div>
        <div>
          <label htmlFor="konum" className="mb-1.5 block text-sm font-medium text-ink-soft">
            Konum / Adres *
          </label>
          <input
            id="konum"
            name="konum"
            required
            className={fieldClass}
            placeholder="İlçe, mahalle veya tam adres"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="hizmetTuru" className="mb-1.5 block text-sm font-medium text-ink-soft">
            Hizmet Türü
          </label>
          <select id="hizmetTuru" name="hizmetTuru" className={fieldClass}>
            <option value="">Seçiniz</option>
            {hizmetTurleri.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="tercihEdilenTarih"
            className="mb-1.5 block text-sm font-medium text-ink-soft"
          >
            Tercih Edilen Tarih
          </label>
          <input
            id="tercihEdilenTarih"
            name="tercihEdilenTarih"
            type="date"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="mesaj" className="mb-1.5 block text-sm font-medium text-ink-soft">
          Mesajınız
        </label>
        <textarea
          id="mesaj"
          name="mesaj"
          rows={4}
          className={`${fieldClass} resize-none`}
          placeholder="Eklemek istediğiniz detaylar..."
        />
      </div>

      {error && (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {success && queueInfo && (
        <div className="border border-flame/25 bg-flame/5 p-5">
          <p className="font-display text-lg font-semibold text-ink">
            Talebiniz kuyruğa eklendi
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="bg-white p-4 text-center">
              <p className="text-xs uppercase tracking-wider text-ink-muted">Sıra</p>
              <p className="mt-1 font-display text-2xl font-bold text-flame">
                #{queueInfo.position}
              </p>
            </div>
            <div className="bg-white p-4 text-center">
              <p className="text-xs uppercase tracking-wider text-ink-muted">Kuyrukta</p>
              <p className="mt-1 font-display text-2xl font-bold text-ink">
                {queueInfo.total}
              </p>
            </div>
            <div className="bg-white p-4 text-center">
              <p className="text-xs uppercase tracking-wider text-ink-muted">Takip kodu</p>
              <p className="mt-1 font-mono text-lg font-bold text-ink">
                {queueInfo.ticketCode}
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-ink-muted">
            Bu kodu saklayın; aşağıdan sıra durumunuzu sorgulayabilirsiniz.
          </p>
        </div>
      )}

      {success && !queueInfo && (
        <p className="border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="bg-flame px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-flame-soft disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Kuyruğa ekleniyor..." : "Randevu Talebi Gönder"}
      </button>
    </form>
  );
}
