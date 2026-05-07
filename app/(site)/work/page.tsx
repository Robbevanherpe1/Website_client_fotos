import Image from "next/image";
import Link from "next/link";
import { readSiteData } from "@/lib/site";
import { Reveal } from "@/app/(site)/components/Reveal";

export default async function WorkIndexPage() {
  const data = await readSiteData();

  return (
    <div className="space-y-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Work
          </h1>
          <p className="mt-2 max-w-2xl text-white/70">
            Browse galleries. In Admin, you can add new ones in seconds.
          </p>
        </div>
        <Link
          className="hidden sm:inline-flex h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
          href="/contact"
        >
          Start a project
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.galleries.map((g, i) => (
          <Reveal key={g.slug} delayMs={Math.min(i * 70, 280)}>
            <Link
              href={`/work/${g.slug}`}
              className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-white/5"
            >
              <div className="relative aspect-[4/3]">
                {g.coverImage ? (
                  <Image
                    alt={g.title}
                    src={g.coverImage}
                    fill
                    className="object-cover opacity-90 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(800px_circle_at_20%_20%,rgba(255,255,255,0.10),transparent_55%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="text-lg font-semibold">{g.title}</div>
                  {g.description ? (
                    <div className="mt-1 text-sm text-white/70 line-clamp-2">
                      {g.description}
                    </div>
                  ) : null}
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

