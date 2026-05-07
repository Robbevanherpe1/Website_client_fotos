import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#07070A] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(34,197,94,0.16),transparent_55%),radial-gradient(900px_circle_at_70%_30%,rgba(14,165,233,0.12),transparent_60%),radial-gradient(900px_circle_at_60%_80%,rgba(168,85,247,0.10),transparent_55%)]" />
      <div className="mx-auto w-full max-w-6xl px-5 py-10">{children}</div>
    </div>
  );
}

