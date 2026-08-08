export type RequestStatus = "beklemede" | "onaylandı" | "reddedildi";

export interface ContactRequest {
  id: string;
  ad: string;
  soyad: string;
  telefon: string;
  konum: string;
  mesaj?: string;
  hizmetTuru?: string;
  tercihEdilenTarih?: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ContactFormData {
  ad: string;
  soyad: string;
  telefon: string;
  konum: string;
  mesaj?: string;
  hizmetTuru?: string;
  tercihEdilenTarih?: string;
}

export interface QueueStatusResponse {
  id: string;
  trackingCode: string;
  status: RequestStatus;
  queuePosition: number | null;
  queueTotal: number;
  ad: string;
  soyad: string;
  createdAt: string;
}
