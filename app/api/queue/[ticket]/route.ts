import { NextResponse } from "next/server";
import { getAllRequests } from "@/lib/db";
import { findRequestByTicket, getQueueInfo, getTicketCode } from "@/lib/queue";

const statusMessages: Record<string, string> = {
  beklemede: "Talebiniz kuyrukta bekliyor.",
  onaylandı: "Talebiniz onaylandı. En kısa sürede sizinle iletişime geçilecek.",
  reddedildi: "Talebiniz değerlendirildi ancak şu an için uygun görülmedi.",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ ticket: string }> }
) {
  try {
    const { ticket } = await params;
    const requests = await getAllRequests();
    const contact = findRequestByTicket(requests, ticket);

    if (!contact) {
      return NextResponse.json({ error: "Talep bulunamadı." }, { status: 404 });
    }

    const queue = getQueueInfo(requests, contact.id);

    return NextResponse.json({
      id: contact.id,
      ticketCode: getTicketCode(contact.id),
      ad: contact.ad,
      soyad: contact.soyad,
      status: contact.status,
      statusMessage: statusMessages[contact.status],
      createdAt: contact.createdAt,
      queue:
        contact.status === "beklemede" && queue
          ? {
              position: queue.queuePosition,
              total: queue.queueTotal,
              ahead: queue.queuePosition - 1,
            }
          : null,
    });
  } catch {
    return NextResponse.json({ error: "Sorgu başarısız." }, { status: 500 });
  }
}
