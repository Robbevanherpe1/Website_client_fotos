import Image from "next/image";
import Link from "next/link";
import { readSiteData } from "@/lib/site";
import { Carousel } from "@/app/(site)/components/Carousel";
import { Reveal } from "@/app/(site)/components/Reveal";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
      {children}
    </span>
  );
}

export default async function HomePage() {
  const data = await readSiteData();
  const featured = data.galleries.filter((g) => data.featuredGallerySlugs.includes(g.slug));

  return (
    <div className="space-y-14">
      <section className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap gap-2">
            <Pill>Photography</Pill>
            <Pill>Design</Pill>
            <Pill>Art direction</Pill>
          </div>

          <Reveal>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              {data.hero.headline}
            </h1>
          </Reveal>
          <Reveal delayMs={80}>
            <p className="max-w-2xl text-pretty text-lg leading-8 text-white/75">
              {data.hero.subheadline}
            </p>
          </Reveal>

          <Reveal delayMs={140} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/work"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              View work
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Book a shoot
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delayMs={120}>
            <div className="space-y-3">
              <div className="text-xs font-medium tracking-wide text-white/65">Featured</div>
              <Carousel ariaLabel="Featured work carousel">
                {featured.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/work/${g.slug}`}
                    className="group block overflow-hidden rounded-3xl border border-white/10 bg-black/30"
                  >
                    <div className="relative aspect-[16/10]">
                      {g.coverImage ? (
                        <Image
                          alt={g.title}
                          src={g.coverImage}
                          fill
                          className="object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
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
                ))}
              </Carousel>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Clean visuals. Calm process. Strong results.
          </h2>
          <p className="mt-3 max-w-2xl text-white/75">
            This site is fully editable from the Admin area (no database). Your client can upload images, add galleries, and create simple content pages in a visual way.
          </p>
        </div>
        <div className="lg:col-span-4 flex gap-3 lg:justify-end">
          <Link
            href="/page/services"
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Services
          </Link>
          <Link
            href="/work"
            className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:bg-white/90"
          >
            Work
          </Link>
        </div>
      </section>
    </div>
  );
}

