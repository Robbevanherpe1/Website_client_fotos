import Image from "next/image";
import { readSiteData } from "@/lib/site";

export default async function AboutPage() {
  const data = await readSiteData();

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7 space-y-5">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          About
        </h1>
        <p className="text-lg leading-8 text-white/75">
          {data.brand.name} is a freelance photographer and designer focused on
          modern, minimal visuals—portraits, campaigns, and identity work with a
          calm workflow and sharp results.
        </p>
        <div className="space-y-3 text-white/75">
          <p>
            The goal is simple: make your work feel effortless, look timeless,
            and convert.
          </p>
          <p>
            This website is built so you can keep it updated without a database:
            upload images, add galleries, and publish content pages from the
            Admin area.
          </p>
        </div>

        <div className="mt-2 grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 sm:grid-cols-2">
          <div>
            <div className="text-sm font-semibold">Signature</div>
            <div className="mt-1 text-sm text-white/70">
              Clean light · honest color · minimal retouching
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold">Deliverables</div>
            <div className="mt-1 text-sm text-white/70">
              Galleries, social crops, campaign sets, brand layouts
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <Image
            alt="About placeholder"
            src="/uploads/demo/portrait-2.svg"
            width={1600}
            height={1000}
            className="h-auto w-full object-cover opacity-95"
          />
        </div>
      </div>
    </div>
  );
}

