import Link from "next/link";
import { readSiteData } from "@/lib/site";

export default async function ContactPage() {
  const data = await readSiteData();

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-5">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Contact
        </h1>
        <p className="text-lg leading-8 text-white/75">
          Tell me what you’re building. I’ll reply with a simple plan, timeline,
          and quote.
        </p>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="text-sm font-semibold">Fast route</div>
          <div className="mt-2 space-y-2 text-sm text-white/75">
            <div>1) What do you need (photo / design / both)?</div>
            <div>2) When do you need it?</div>
            <div>3) Where will it be used (web, ads, print, socials)?</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="text-sm font-semibold">Email</div>
          {data.brand.email ? (
            <a
              href={`mailto:${data.brand.email}`}
              className="mt-2 block text-lg font-semibold text-white hover:underline"
            >
              {data.brand.email}
            </a>
          ) : (
            <div className="mt-2 text-white/70">Set `brand.email` in content.</div>
          )}

          <div className="mt-6 text-sm font-semibold">Links</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.brand.instagram ? (
              <a
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                href={data.brand.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            ) : null}
            {data.brand.behance ? (
              <a
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                href={data.brand.behance}
                target="_blank"
                rel="noreferrer"
              >
                Behance
              </a>
            ) : null}
            <Link
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
              href="/work"
            >
              Work
            </Link>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-4 text-xs text-white/65">
            Tip: the client can update content and upload images in <span className="text-white/85">Dev</span> (footer).
          </div>
        </div>
      </div>
    </div>
  );
}

