import Link from "next/link";
import Image from "next/image";
import { readSiteData } from "@/lib/site";
import { notFound } from "next/navigation";
import Lightbox from "./Lightbox";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await readSiteData();
  const gallery = data.galleries.find((g) => g.slug === slug);
  if (!gallery) return notFound();
  const hero = gallery.coverImage || gallery.images[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <Link href="/work" className="text-sm text-white/70 hover:text-white">
            ← Back to Work
          </Link>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {gallery.title}
          </h1>
          {gallery.description ? (
            <p className="max-w-2xl text-white/70">{gallery.description}</p>
          ) : null}
        </div>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:bg-white/90"
        >
          Book something like this
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-12">
          {hero ? (
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <div className="relative aspect-[21/9]">
                <Image
                  alt={gallery.title}
                  src={hero}
                  fill
                  className="object-cover opacity-95"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-4 py-2 text-sm text-white/80 backdrop-blur">
                  {gallery.images.length} images · click any image to open
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-12 relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="text-sm font-semibold text-white/85">Gallery</div>
            <div className="text-sm text-white/65">{gallery.images.length} images</div>
          </div>
          <Lightbox images={gallery.images} title={gallery.title} />
        </div>
      </div>
    </div>
  );
}

