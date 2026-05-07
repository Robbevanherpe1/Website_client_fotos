"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(() => password.trim().length >= 1 && !pending, [password, pending]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const j = (await res.json().catch(() => null)) as unknown;
        const msg =
          typeof j === "object" &&
          j !== null &&
          "error" in j &&
          typeof (j as { error?: unknown }).error === "string"
            ? ((j as { error: string }).error as string)
            : "Login failed";
        throw new Error(msg);
      }
      window.location.href = "/admin";
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
      setPending(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="space-y-2">
        <Link href="/" className="text-sm text-white/70 hover:text-white">
          ← Back to site
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Admin</h1>
        <p className="text-white/70">
          Password-protected editing (no database). The password hash lives in <code className="text-white/85">.env.local</code>.
        </p>
      </div>

      <form onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-4">
        <label className="block space-y-2">
          <div className="text-sm font-semibold">Password</div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/40 px-4 text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-white/20"
            placeholder="Enter admin password"
            autoFocus
          />
        </label>

        {error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        ) : null}

        <button
          disabled={!canSubmit}
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition hover:bg-white/90 disabled:opacity-50"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

