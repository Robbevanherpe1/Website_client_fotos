import { NextResponse } from "next/server";
import crypto from "node:crypto";
import path from "node:path";
import { promises as fs } from "node:fs";
import { isAdminRequestAuthed } from "@/lib/adminAuth";

export const runtime = "nodejs";

function safeExtFromType(type: string): string {
  if (type === "image/jpeg") return "jpg";
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  if (type === "image/gif") return "gif";
  if (type === "image/svg+xml") return "svg";
  return "bin";
}

export async function POST(req: Request) {
  if (!(await isAdminRequestAuthed()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const files = form.getAll("files").filter((f) => f instanceof File) as File[];
  if (!files.length) return NextResponse.json({ error: "No files" }, { status: 400 });

  const now = new Date();
  const folder = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
  await fs.mkdir(uploadDir, { recursive: true });

  const urls: string[] = [];

  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;
    const ext = safeExtFromType(file.type);
    const base = crypto.randomBytes(16).toString("hex");
    const filename = `${base}.${ext}`;
    const abs = path.join(uploadDir, filename);
    const buf = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(abs, buf);
    urls.push(`/uploads/${folder}/${filename}`);
  }

  if (!urls.length) return NextResponse.json({ error: "No supported images" }, { status: 400 });
  return NextResponse.json({ urls });
}

