"use client";

import { useCallback, useEffect, useState } from "react";
import type { ContactRequest, RequestStatus } from "@/lib/types";

interface Stats {
  toplam: number;
  beklemede: number;
  onaylandı: number;
  reddedildi: number;
  kuyrukUzunlugu?: number;
}

interface QueuedItem extends ContactRequest {
  queuePosition: number;
}

interface QueueData {
  total: number;
  items: QueuedItem[];
}

type ContactWithQueue = ContactRequest & { queuePosition?: number | null };

const statusLabels: Record<RequestStatus, string> = {
  beklemede: "Beklemede",
  onaylandı: "Onaylandı",
  reddedildi: "Reddedildi",
};

const statusColors: Record<RequestStatus, string> = {
  beklemede: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  onaylandı: "bg-green-500/20 text-green-400 border-green-500/30",
  reddedildi: "bg-red-500/20 text-red-400 border-red-500/30",
};

type FilterStatus = RequestStatus | "tümü";
type ViewMode = "kuyruk" | "talepler";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [requests, setRequests] = useState<ContactWithQueue[]>([]);
  const [queue, setQueue] = useState<QueueData | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [filter, setFilter] = useState<FilterStatus>("tümü");
  const [view, setView] = useState<ViewMode>("kuyruk");
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/requests");
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      setRequests(data.requests);
      setStats(data.stats);
      setQueue(data.queue);
      setAuthenticated(true);
    } catch {
      setLoginError("Veriler yüklenemedi.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setLoginError("Geçersiz şifre.");
      return;
    }
    setAuthenticated(true);
    fetchRequests();
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setRequests([]);
    setStats(null);
    setQueue(null);
  }

  async function updateStatus(id: string, status: RequestStatus) {
    const res = await fetch(`/api/admin/requests/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) fetchRequests();
  }

  async function processNext() {
    setProcessing(true);
    try {
      const res = await fetch("/api/admin/queue", { method: "POST" });
      if (res.ok) fetchRequests();
    } finally {
      setProcessing(false);
    }
  }

  const filtered =
    filter === "tümü" ? requests : requests.filter((r) => r.status === filter);

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <p className="text-slate-400">Yükleniyor...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-8">
          <h1 className="font-display text-2xl font-bold text-white">Admin Girişi</h1>
          <p className="mt-2 text-sm text-slate-400">Trakya Yarımada Isı yönetim paneli</p>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm text-slate-300">
                Şifre
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none focus:border-brand-500"
                required
              />
            </div>
            {loginError && <p className="text-sm text-red-400">{loginError}</p>}
            <button
              type="submit"
              className="w-full rounded-lg bg-brand-600 py-3 font-medium text-white hover:bg-brand-500"
            >
              Giriş Yap
            </button>
          </form>
          <a href="/" className="mt-4 block text-center text-sm text-slate-500 hover:text-brand-400">
            ← Ana sayfaya dön
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="border-b border-white/10 bg-slate-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-display text-xl font-bold text-white">Yönetim Paneli</h1>
            <p className="text-sm text-slate-400">
              Randevu kuyruğu & müşteri talepleri
              {queue && queue.total > 0 && (
                <span className="ml-2 text-brand-400">· {queue.total} kişi kuyrukta</span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="text-sm text-slate-400 hover:text-white">
              Site
            </a>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
            >
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {stats && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard label="Toplam Talep" value={stats.toplam} color="text-white" />
            <StatCard
              label="Kuyruk (Beklemede)"
              value={stats.kuyrukUzunlugu ?? stats.beklemede}
              color="text-brand-400"
            />
            <StatCard label="Beklemede" value={stats.beklemede} color="text-amber-400" />
            <StatCard label="Onaylandı" value={stats.onaylandı} color="text-green-400" />
            <StatCard label="Reddedildi" value={stats.reddedildi} color="text-red-400" />
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            onClick={() => setView("kuyruk")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              view === "kuyruk"
                ? "bg-brand-600 text-white"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            Randevu Kuyruğu
            {queue && <span className="ml-1.5 opacity-70">({queue.total})</span>}
          </button>
          <button
            onClick={() => setView("talepler")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              view === "talepler"
                ? "bg-brand-600 text-white"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            Tüm Talepler
          </button>
        </div>

        {view === "kuyruk" ? (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-400">
                FIFO sırası — en eski talep en üstte (Sıra #1)
              </p>
              <button
                onClick={processNext}
                disabled={processing || !queue?.total}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {processing ? "İşleniyor..." : "Sıradakini Onayla"}
              </button>
            </div>

            {loading ? (
              <p className="mt-8 text-slate-400">Yükleniyor...</p>
            ) : !queue?.items.length ? (
              <p className="mt-8 rounded-xl border border-white/10 bg-slate-900 p-8 text-center text-slate-400">
                Kuyruk boş — bekleyen randevu yok.
              </p>
            ) : (
              <div className="mt-6 space-y-3">
                {queue.items.map((req, index) => (
                  <div
                    key={req.id}
                    className={`rounded-xl border p-5 ${
                      index === 0
                        ? "border-brand-500/40 bg-brand-500/5"
                        : "border-white/10 bg-slate-900"
                    }`}
                  >
                    <div className="flex flex-wrap items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold ${
                          index === 0
                            ? "bg-brand-600 text-white"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        #{req.queuePosition}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold text-white">
                            {req.ad} {req.soyad}
                          </h3>
                          {index === 0 && (
                            <span className="rounded-full bg-brand-600/20 px-2 py-0.5 text-xs text-brand-400">
                              Sıradaki
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-slate-400">
                          {new Date(req.createdAt).toLocaleString("tr-TR")}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm">
                          <span className="text-slate-400">
                            📞 <span className="text-slate-200">{req.telefon}</span>
                          </span>
                          <span className="text-slate-400">
                            📍 <span className="text-slate-200">{req.konum}</span>
                          </span>
                          {req.hizmetTuru && (
                            <span className="text-slate-400">
                              🔧 <span className="text-slate-200">{req.hizmetTuru}</span>
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => updateStatus(req.id, "onaylandı")}
                          className="rounded-lg bg-green-600/20 px-3 py-1.5 text-xs font-medium text-green-400 hover:bg-green-600/30"
                        >
                          Onayla
                        </button>
                        <button
                          onClick={() => updateStatus(req.id, "reddedildi")}
                          className="rounded-lg bg-red-600/20 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-600/30"
                        >
                          Reddet
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap gap-2">
              {(["tümü", "beklemede", "onaylandı", "reddedildi"] as FilterStatus[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    filter === s
                      ? "bg-brand-600 text-white"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {s === "tümü" ? "Tümü" : statusLabels[s]}
                  {stats && s !== "tümü" && (
                    <span className="ml-1.5 opacity-70">({stats[s as RequestStatus]})</span>
                  )}
                </button>
              ))}
            </div>

            {loading ? (
              <p className="mt-8 text-slate-400">Yükleniyor...</p>
            ) : filtered.length === 0 ? (
              <p className="mt-8 rounded-xl border border-white/10 bg-slate-900 p-8 text-center text-slate-400">
                Bu kategoride talep bulunmuyor.
              </p>
            ) : (
              <div className="mt-6 space-y-4">
                {filtered.map((req) => (
                  <RequestCard
                    key={req.id}
                    req={req}
                    onUpdateStatus={updateStatus}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function RequestCard({
  req,
  onUpdateStatus,
}: {
  req: ContactWithQueue;
  onUpdateStatus: (id: string, status: RequestStatus) => void;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          {req.queuePosition != null && req.status === "beklemede" && (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 font-display font-bold text-amber-400">
              #{req.queuePosition}
            </span>
          )}
          <div>
            <h3 className="text-lg font-semibold text-white">
              {req.ad} {req.soyad}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {new Date(req.createdAt).toLocaleString("tr-TR")}
            </p>
          </div>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-medium ${statusColors[req.status]}`}
        >
          {statusLabels[req.status]}
        </span>
      </div>

      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <Info label="Telefon" value={req.telefon} />
        <Info label="Konum" value={req.konum} />
        {req.hizmetTuru && <Info label="Hizmet" value={req.hizmetTuru} />}
        {req.tercihEdilenTarih && <Info label="Tercih Tarihi" value={req.tercihEdilenTarih} />}
      </div>

      {req.mesaj && (
        <p className="mt-3 rounded-lg bg-slate-800/50 p-3 text-sm text-slate-300">{req.mesaj}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {(["beklemede", "onaylandı", "reddedildi"] as RequestStatus[]).map((s) => (
          <button
            key={s}
            onClick={() => onUpdateStatus(req.id, s)}
            disabled={req.status === s}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition disabled:opacity-40 ${
              req.status === s
                ? "bg-brand-600 text-white"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            {statusLabels[s]}
          </button>
        ))}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900 p-6">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`mt-1 font-display text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-slate-500">{label}: </span>
      <span className="text-slate-200">{value}</span>
    </div>
  );
}
