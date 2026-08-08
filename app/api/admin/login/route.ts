import { NextResponse } from "next/server";
import { createSessionCookie, getAdminPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { password } = (await request.json()) as { password?: string };

    if (!password || password !== getAdminPassword()) {
      return NextResponse.json({ error: "Geçersiz şifre." }, { status: 401 });
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set(createSessionCookie());
    return response;
  } catch {
    return NextResponse.json({ error: "Giriş başarısız." }, { status: 500 });
  }
}
