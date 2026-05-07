import { NextResponse } from "next/server";
import { isAdminRequestAuthed } from "@/lib/adminAuth";
import { readSiteData, writeSiteData, type SiteData } from "@/lib/site";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAdminRequestAuthed()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await readSiteData();
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  if (!(await isAdminRequestAuthed()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json().catch(() => null)) as SiteData | null;
  if (!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });

  if (!body.brand?.name || !body.hero?.headline) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  await writeSiteData(body);
  return NextResponse.json({ ok: true });
}

