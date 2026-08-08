import type { ContactRequest } from "./types";

export interface QueuedRequest extends ContactRequest {
  queuePosition: number;
}

export interface QueueSnapshot {
  total: number;
  items: QueuedRequest[];
}

/** Beklemedeki talepleri FIFO (en eski önce) sıralar */
export function getPendingQueue(requests: ContactRequest[]): ContactRequest[] {
  return requests
    .filter((r) => r.status === "beklemede")
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export function getQueueSnapshot(requests: ContactRequest[]): QueueSnapshot {
  const pending = getPendingQueue(requests);
  return {
    total: pending.length,
    items: pending.map((r, index) => ({
      ...r,
      queuePosition: index + 1,
    })),
  };
}

export function getQueuePosition(
  requests: ContactRequest[],
  id: string
): { position: number; total: number } | null {
  const pending = getPendingQueue(requests);
  const index = pending.findIndex((r) => r.id === id);
  if (index === -1) return null;
  return { position: index + 1, total: pending.length };
}

export function getNextInQueue(requests: ContactRequest[]): ContactRequest | null {
  const pending = getPendingQueue(requests);
  return pending[0] ?? null;
}

export function formatTrackingCode(id: string): string {
  return id.replace(/-/g, "").slice(0, 8).toUpperCase();
}

export function findRequestByTrackingCode(
  requests: ContactRequest[],
  code: string
): ContactRequest | null {
  const normalized = code.replace(/-/g, "").toUpperCase();
  return (
    requests.find((r) => r.id.replace(/-/g, "").toUpperCase().startsWith(normalized)) ??
    null
  );
}

export interface QueueInfo {
  queuePosition: number;
  queueTotal: number;
  ticketCode: string;
}

export function getQueueInfo(requests: ContactRequest[], id: string): QueueInfo | null {
  const pos = getQueuePosition(requests, id);
  if (!pos) return null;
  return {
    queuePosition: pos.position,
    queueTotal: pos.total,
    ticketCode: formatTrackingCode(id),
  };
}

export const getTicketCode = formatTrackingCode;
export const findRequestByTicket = findRequestByTrackingCode;
