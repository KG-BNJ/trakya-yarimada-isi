import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllRequests, updateRequestStatus } from "@/lib/db";
import { getQueueSnapshot, getNextInQueue } from "@/lib/queue";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const requests = await getAllRequests();
  const queue = getQueueSnapshot(requests);
  const next = getNextInQueue(requests);

  return NextResponse.json({ queue, next });
}

/** Kuyruktaki sıradaki (en eski beklemede) talebi onaylar */
export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const requests = await getAllRequests();
  const next = getNextInQueue(requests);

  if (!next) {
    return NextResponse.json({ error: "Kuyrukta bekleyen talep yok." }, { status: 404 });
  }

  const updated = await updateRequestStatus(next.id, "onaylandı");
  const refreshed = await getAllRequests();

  return NextResponse.json({
    processed: updated,
    queue: getQueueSnapshot(refreshed),
  });
}
