"use client";

import { useState } from "react";

interface QueueResult {
  ticketCode: string;
  ad: string;
  soyad: string;
  status: string;
  statusMessage: string;
  queue: { position: number; total: number; ahead: number } | null;
}

export default function QueueTracker() {
  const [ticket, setTicket] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<QueueResult | null>(null);

  async function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    if (!ticket.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`/api/queue/${encodeURIComponent(ticket.trim())}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Talep bulunamadı.");
        return;
      }

      setResult(data);
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10 border-t border-ink/10 pt-10">
      <h3 className="font-display text-xl font-semibold text-ink">Sıra durumu sorgula</h3>
      <p className="mt-1 text-sm text-ink-muted">
        Takip kodunuzla kuyruktaki yerinizi öğrenin.
      </p>

      <form onSubmit={handleCheck} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={ticket}
          onChange={(e) => setTicket(e.target.value.toUpperCase())}
          placeholder="Örn: A1B2C3D4"
          className="flex-1 border border-ink/15 bg-white px-4 py-3.5 font-mono text-ink uppercase outline-none transition focus:border-flame"
          maxLength={36}
        />
        <button
          type="submit"
          disabled={loading}
          className="border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white disabled:opacity-60"
        >
          {loading ? "Sorgulanıyor..." : "Sorgula"}
        </button>
      </form>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {result && (
        <div className="mt-5 border border-ink/10 bg-mist p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium text-ink">
              {result.ad} {result.soyad}
            </p>
            <span className="font-mono text-sm text-flame">{result.ticketCode}</span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">{result.statusMessage}</p>

          {result.queue && (
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="bg-white p-3 text-center">
                <p className="text-xs text-ink-muted">Sıranız</p>
                <p className="font-display text-xl font-bold text-flame">
                  #{result.queue.position}
                </p>
              </div>
              <div className="bg-white p-3 text-center">
                <p className="text-xs text-ink-muted">Kuyrukta</p>
                <p className="font-display text-xl font-bold text-ink">
                  {result.queue.total}
                </p>
              </div>
              <div className="bg-white p-3 text-center">
                <p className="text-xs text-ink-muted">Önünüzde</p>
                <p className="font-display text-xl font-bold text-ink">
                  {result.queue.ahead}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
