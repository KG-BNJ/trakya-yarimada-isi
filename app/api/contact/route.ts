import { NextResponse } from "next/server";
import { createRequest } from "@/lib/db";
import type { ContactFormData } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactFormData;

    if (!body.ad?.trim() || !body.soyad?.trim() || !body.telefon?.trim() || !body.konum?.trim()) {
      return NextResponse.json(
        { error: "Ad, soyad, telefon ve konum alanları zorunludur." },
        { status: 400 }
      );
    }

    const { request: contact, queue } = await createRequest({
      ad: body.ad.trim(),
      soyad: body.soyad.trim(),
      telefon: body.telefon.trim(),
      konum: body.konum.trim(),
      mesaj: body.mesaj?.trim(),
      hizmetTuru: body.hizmetTuru?.trim(),
      tercihEdilenTarih: body.tercihEdilenTarih?.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        id: contact.id,
        queue: {
          position: queue.queuePosition,
          total: queue.queueTotal,
          ticketCode: queue.ticketCode,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "İstek kaydedilemedi." }, { status: 500 });
  }
}
