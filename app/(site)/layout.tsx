import Link from "next/link";
import type { ReactNode } from "react";
import { readSiteData } from "@/lib/site";

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-full px-3 py-2 text-sm font-medium text-white/80 transition hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
    >
      {children}
    </Link>
  );
}

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const data = await readSiteData();

  return (
    <div className="min-h-dvh bg-[#07070A] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-fun bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(168,85,247,0.25),transparent_55%),radial-gradient(900px_circle_at_70%_30%,rgba(14,165,233,0.18),transparent_60%),radial-gradient(900px_circle_at_60%_80%,rgba(249,115,22,0.12),transparent_55%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 grain" />
      <div className="pointer-events-none fixed -z-10 left-[8%] top-[14%] h-56 w-56 rounded-full bg-fuchsia-500/10 blur-2xl blob" />
      <div className="pointer-events-none fixed -z-10 right-[10%] top-[22%] h-64 w-64 rounded-full bg-sky-400/10 blur-2xl blob [animation-delay:1.3s]" />
      <div className="pointer-events-none fixed -z-10 right-[18%] bottom-[18%] h-72 w-72 rounded-full bg-orange-400/10 blur-2xl blob [animation-delay:2.1s]" />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/40 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="group inline-flex items-baseline gap-2">
            <span className="text-sm font-semibold tracking-wide text-white">
              {data.brand.name}
            </span>
            <span className="hidden text-xs text-white/60 sm:inline">
              {data.brand.tagline}
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            <NavLink href="/work">Work</NavLink>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/contact">Contact</NavLink>
            <NavLink href="/page/services">Services</NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 py-12">{children}</main>

      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="text-sm font-semibold">{data.brand.name}</div>
            <div className="text-sm text-white/70">{data.brand.location}</div>
            {data.brand.email ? (
              <a
                className="block text-sm text-white/80 hover:text-white"
                href={`mailto:${data.brand.email}`}
              >
                {data.brand.email}
              </a>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
            {data.brand.instagram ? (
              <a className="hover:text-white" href={data.brand.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            ) : null}
            {data.brand.behance ? (
              <a className="hover:text-white" href={data.brand.behance} target="_blank" rel="noreferrer">
                Behance
              </a>
            ) : null}
            <span className="text-white/25">•</span>
            <Link className="rounded-full px-3 py-1.5 hover:bg-white/10 hover:text-white" href="/admin">
              Dev
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

