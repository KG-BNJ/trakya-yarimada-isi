import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllRequests, getRequestStats } from "@/lib/db";
import { getQueueSnapshot } from "@/lib/queue";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const requests = await getAllRequests();
  const [stats, queue] = await Promise.all([
    getRequestStats(),
    Promise.resolve(getQueueSnapshot(requests)),
  ]);

  const requestsWithQueue = requests.map((r) => {
    const inQueue = queue.items.find((q) => q.id === r.id);
    return {
      ...r,
      queuePosition: inQueue?.queuePosition ?? null,
    };
  });

  return NextResponse.json({ requests: requestsWithQueue, stats, queue });
}
