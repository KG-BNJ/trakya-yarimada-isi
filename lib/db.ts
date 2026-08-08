import { v4 as uuidv4 } from "uuid";
import { readAllRequests, writeAllRequests } from "./storage";
import { getPendingQueue, getQueueInfo } from "./queue";
import type { ContactFormData, ContactRequest, RequestStatus } from "./types";
import type { QueueInfo } from "./queue";

async function readAll(): Promise<ContactRequest[]> {
  return readAllRequests();
}

async function writeAll(requests: ContactRequest[]): Promise<void> {
  await writeAllRequests(requests);
}

export async function createRequest(
  data: ContactFormData
): Promise<{ request: ContactRequest; queue: QueueInfo }> {
  const now = new Date().toISOString();
  const request: ContactRequest = {
    id: uuidv4(),
    ...data,
    status: "beklemede",
    createdAt: now,
    updatedAt: now,
  };

  const requests = await readAll();
  requests.push(request);
  await writeAll(requests);

  const all = await readAll();
  const queue = getQueueInfo(all, request.id)!;
  return { request, queue };
}

export async function getAllRequests(): Promise<ContactRequest[]> {
  const requests = await readAll();
  return requests.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function updateRequestStatus(
  id: string,
  status: RequestStatus
): Promise<ContactRequest | null> {
  const requests = await readAll();
  const index = requests.findIndex((r) => r.id === id);
  if (index === -1) return null;

  requests[index] = {
    ...requests[index],
    status,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(requests);
  return requests[index];
}

export async function getRequestStats() {
  const requests = await readAll();
  const queue = getPendingQueue(requests);
  return {
    toplam: requests.length,
    beklemede: queue.length,
    onaylandı: requests.filter((r) => r.status === "onaylandı").length,
    reddedildi: requests.filter((r) => r.status === "reddedildi").length,
    kuyrukUzunlugu: queue.length,
  };
}

export async function processNextInQueue(): Promise<ContactRequest | null> {
  const requests = await readAll();
  const queue = getPendingQueue(requests);
  if (queue.length === 0) return null;

  return updateRequestStatus(queue[0].id, "onaylandı");
}

export async function getRequestById(id: string): Promise<ContactRequest | null> {
  const requests = await readAll();
  return requests.find((r) => r.id === id) ?? null;
}
