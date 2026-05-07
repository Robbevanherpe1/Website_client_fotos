import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

function sign(value: string): string {
  const secret = requireEnv("ADMIN_SESSION_SECRET");
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

export function createSessionCookie(): string {
  const issuedAt = Date.now().toString();
  const sig = sign(issuedAt);
  return `${issuedAt}.${sig}`;
}

export function verifySessionCookie(value: string | undefined | null): boolean {
  if (!value) return false;
  const [issuedAt, sig] = value.split(".");
  if (!issuedAt || !sig) return false;
  const expected = sign(issuedAt);
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const ageMs = Date.now() - Number(issuedAt);
  // 7 days
  if (!Number.isFinite(ageMs) || ageMs < 0 || ageMs > 7 * 24 * 60 * 60 * 1000) return false;
  return true;
}

function sha256Base64Url(input: string): string {
  return crypto.createHash("sha256").update(input).digest("base64url");
}

export function verifyPassword(plain: string): boolean {
  const expected = requireEnv("ADMIN_PASSWORD_SHA256");
  const secret = requireEnv("ADMIN_SESSION_SECRET");
  const normalized = plain.trim();
  if (!normalized) return false;

  const got = sha256Base64Url(`${normalized}|${secret}`);

  try {
    return crypto.timingSafeEqual(Buffer.from(got), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function isAdminRequestAuthed(): Promise<boolean> {
  const store = await cookies();
  const c = store.get(COOKIE_NAME)?.value;
  return verifySessionCookie(c);
}

export const adminCookie = {
  name: COOKIE_NAME,
  options: {
    httpOnly: true as const,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  },
};

