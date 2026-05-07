import Link from "next/link";
import { notFound } from "next/navigation";
import { readSiteData } from "@/lib/site";

function RichText({ content }: { content: string }) {
  return (
    <div className="text-white/75 leading-8 text-pretty">
      {content.split("\n").map((line, idx) => (
        <p key={idx} className={idx === 0 ? "" : "mt-4"}>
          {line}
        </p>
      ))}
    </div>
  );
}

export default async function ContentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await readSiteData();
  const page = data.pages.find((p) => p.slug === slug);
  if (!page) return notFound();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Link href="/" className="text-sm text-white/70 hover:text-white">
          ← Home
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {page.title}
        </h1>
      </div>

      <div className="space-y-8 rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-10">
        {page.blocks.map((b, idx) => {
          if (b.type === "richText") return <RichText key={idx} content={b.content} />;
          if (b.type === "list") {
            return (
              <div key={idx} className="space-y-3">
                {b.title ? (
                  <div className="text-sm font-semibold text-white/90">{b.title}</div>
                ) : null}
                <ul className="grid gap-2 sm:grid-cols-2">
                  {b.items.map((it, i) => (
                    <li
                      key={i}
                      className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/75"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}

