import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { updateRequestStatus } from "@/lib/db";
import type { RequestStatus } from "@/lib/types";

const VALID_STATUSES: RequestStatus[] = ["beklemede", "onaylandı", "reddedildi"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  try {
    const { id } = await params;
    const { status } = (await request.json()) as { status?: RequestStatus };

    if (!status || !VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: "Geçersiz durum." }, { status: 400 });
    }

    const updated = await updateRequestStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: "İstek bulunamadı." }, { status: 404 });
    }

    return NextResponse.json({ request: updated });
  } catch {
    return NextResponse.json({ error: "Güncelleme başarısız." }, { status: 500 });
  }
}
