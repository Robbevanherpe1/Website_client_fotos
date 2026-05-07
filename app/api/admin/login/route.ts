import { NextResponse } from "next/server";
import { adminCookie, createSessionCookie, verifyPassword } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as null | { password?: string };
    const password = body?.password ?? "";
    const ok = verifyPassword(password);
    if (!ok) return NextResponse.json({ error: "Invalid password" }, { status: 401 });

    const res = NextResponse.json({ ok: true });
    res.cookies.set(adminCookie.name, createSessionCookie(), {
      ...adminCookie.options,
      maxAge: 7 * 24 * 60 * 60,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login error" }, { status: 500 });
  }
}

