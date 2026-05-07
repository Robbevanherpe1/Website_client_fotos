"use client";

import type { SiteData } from "@/lib/site";
import { useMemo, useState } from "react";

type PageBlock = SiteData["pages"][number]["blocks"][number];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

async function uploadFiles(files: FileList): Promise<string[]> {
  const fd = new FormData();
  Array.from(files).forEach((f) => fd.append("files", f));
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  if (!res.ok) throw new Error("Upload failed");
  const j = (await res.json()) as { urls: string[] };
  return j.urls;
}

function errorMessageFromJson(j: unknown, fallback: string): string {
  if (typeof j === "object" && j !== null && "error" in j) {
    const e = (j as { error?: unknown }).error;
    if (typeof e === "string") return e;
  }
  return fallback;
}

export default function AdminEditor({ initial }: { initial: SiteData }) {
  const [data, setData] = useState<SiteData>(initial);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [tab, setTab] = useState<"brand" | "galleries" | "pages">("galleries");

  const dirtyJson = useMemo(() => JSON.stringify(data), [data]);

  async function save() {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/site", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = (await res.json().catch(() => null)) as unknown;
        throw new Error(errorMessageFromJson(j, "Save failed"));
      }
      setNotice("Saved.");
    } catch (e: unknown) {
      setNotice(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
      setTimeout(() => setNotice(null), 2500);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-medium tracking-wide text-white/60">
            Admin editor (file-based)
          </div>
          <div className="text-2xl font-semibold tracking-tight">
            {data.brand.name}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => (window.location.href = "/api/admin/logout")}
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Log out
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex h-10 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-black transition hover:bg-white/90 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["galleries", "pages", "brand"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={[
              "inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-semibold transition",
              tab === t
                ? "bg-white text-black"
                : "border border-white/15 bg-white/5 text-white hover:bg-white/10",
            ].join(" ")}
          >
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
        {notice ? (
          <div className="inline-flex h-10 items-center rounded-full border border-white/10 bg-black/40 px-4 text-sm text-white/75">
            {notice}
          </div>
        ) : null}
      </div>

      {tab === "brand" ? (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Brand name"
              value={data.brand.name}
              onChange={(v) => setData({ ...data, brand: { ...data.brand, name: v } })}
            />
            <Field
              label="Tagline"
              value={data.brand.tagline}
              onChange={(v) =>
                setData({ ...data, brand: { ...data.brand, tagline: v } })
              }
            />
            <Field
              label="Location"
              value={data.brand.location ?? ""}
              onChange={(v) =>
                setData({ ...data, brand: { ...data.brand, location: v } })
              }
            />
            <Field
              label="Email"
              value={data.brand.email ?? ""}
              onChange={(v) => setData({ ...data, brand: { ...data.brand, email: v } })}
            />
            <Field
              label="Instagram URL"
              value={data.brand.instagram ?? ""}
              onChange={(v) =>
                setData({ ...data, brand: { ...data.brand, instagram: v } })
              }
            />
            <Field
              label="Behance URL"
              value={data.brand.behance ?? ""}
              onChange={(v) =>
                setData({ ...data, brand: { ...data.brand, behance: v } })
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Hero headline"
              value={data.hero.headline}
              onChange={(v) => setData({ ...data, hero: { ...data.hero, headline: v } })}
            />
            <Field
              label="Hero subheadline"
              value={data.hero.subheadline}
              onChange={(v) =>
                setData({ ...data, hero: { ...data.hero, subheadline: v } })
              }
            />
          </div>
        </div>
      ) : null}

      {tab === "galleries" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-white/70">
              Add galleries and upload images. Cover image is optional.
            </div>
            <button
              onClick={() => {
                const title = "New Gallery";
                const slug = `new-gallery-${Math.floor(Math.random() * 1000)}`;
                setData({
                  ...data,
                  galleries: [
                    {
                      slug,
                      title,
                      description: "",
                      coverImage: "",
                      images: [],
                    },
                    ...data.galleries,
                  ],
                });
              }}
              className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              + Add gallery
            </button>
          </div>

          <div className="grid gap-4">
            {data.galleries.map((g, idx) => (
              <div
                key={g.slug}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-lg font-semibold">{g.title}</div>
                  <button
                    onClick={() => {
                      const next = [...data.galleries];
                      next.splice(idx, 1);
                      setData({ ...data, galleries: next });
                    }}
                    className="inline-flex h-9 items-center justify-center rounded-full border border-red-500/25 bg-red-500/10 px-4 text-sm font-semibold text-red-200 transition hover:bg-red-500/15"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Title"
                    value={g.title}
                    onChange={(v) => {
                      const next = [...data.galleries];
                      next[idx] = { ...g, title: v, slug: g.slug.startsWith("new-gallery-") ? slugify(v) || g.slug : g.slug };
                      setData({ ...data, galleries: next });
                    }}
                  />
                  <Field
                    label="Slug (URL)"
                    value={g.slug}
                    onChange={(v) => {
                      const next = [...data.galleries];
                      next[idx] = { ...g, slug: slugify(v) || g.slug };
                      setData({ ...data, galleries: next });
                    }}
                  />
                </div>

                <Textarea
                  label="Description"
                  value={g.description ?? ""}
                  onChange={(v) => {
                    const next = [...data.galleries];
                    next[idx] = { ...g, description: v };
                    setData({ ...data, galleries: next });
                  }}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Cover image URL (optional)"
                    value={g.coverImage ?? ""}
                    onChange={(v) => {
                      const next = [...data.galleries];
                      next[idx] = { ...g, coverImage: v };
                      setData({ ...data, galleries: next });
                    }}
                  />
                  <div className="space-y-2">
                    <div className="text-sm font-semibold">Upload cover</div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        if (!e.target.files?.length) return;
                        try {
                          const [url] = await uploadFiles(e.target.files);
                          const next = [...data.galleries];
                          next[idx] = { ...g, coverImage: url };
                          setData({ ...data, galleries: next });
                        } catch (err: unknown) {
                          setNotice(err instanceof Error ? err.message : "Upload failed");
                        } finally {
                          e.target.value = "";
                        }
                      }}
                      className="block w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/80 file:mr-4 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:text-sm file:font-semibold file:text-black hover:file:bg-white/90"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-sm font-semibold">
                      Images ({g.images.length})
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={async (e) => {
                        if (!e.target.files?.length) return;
                        try {
                          const urls = await uploadFiles(e.target.files);
                          const next = [...data.galleries];
                          next[idx] = { ...g, images: [...g.images, ...urls] };
                          setData({ ...data, galleries: next });
                        } catch (err: unknown) {
                          setNotice(err instanceof Error ? err.message : "Upload failed");
                        } finally {
                          e.target.value = "";
                        }
                      }}
                      className="block w-full max-w-sm rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/80 file:mr-4 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:text-sm file:font-semibold file:text-black hover:file:bg-white/90"
                    />
                  </div>

                  {g.images.length ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {g.images.map((src, i) => (
                        <div
                          key={`${src}-${i}`}
                          className="rounded-2xl border border-white/10 bg-black/30 p-3"
                        >
                          <div className="flex items-center gap-3">
                            <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                              {/* Using <img> for simplicity in Admin */}
                              <img
                                src={src}
                                alt=""
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs text-white/75">{src}</div>
                              <div className="mt-2 flex flex-wrap gap-2">
                                <button
                                  onClick={() => {
                                    const imgs = [...g.images];
                                    if (i <= 0) return;
                                    [imgs[i - 1], imgs[i]] = [imgs[i], imgs[i - 1]];
                                    const next = [...data.galleries];
                                    next[idx] = { ...g, images: imgs };
                                    setData({ ...data, galleries: next });
                                  }}
                                  className="inline-flex h-8 items-center justify-center rounded-full border border-white/10 bg-white/5 px-3 text-xs font-semibold text-white/80 hover:bg-white/10 disabled:opacity-40"
                                  disabled={i === 0}
                                  type="button"
                                >
                                  ↑
                                </button>
                                <button
                                  onClick={() => {
                                    const imgs = [...g.images];
                                    if (i >= imgs.length - 1) return;
                                    [imgs[i + 1], imgs[i]] = [imgs[i], imgs[i + 1]];
                                    const next = [...data.galleries];
                                    next[idx] = { ...g, images: imgs };
                                    setData({ ...data, galleries: next });
                                  }}
                                  className="inline-flex h-8 items-center justify-center rounded-full border border-white/10 bg-white/5 px-3 text-xs font-semibold text-white/80 hover:bg-white/10 disabled:opacity-40"
                                  disabled={i === g.images.length - 1}
                                  type="button"
                                >
                                  ↓
                                </button>
                                <button
                                  onClick={() => {
                                    const next = [...data.galleries];
                                    const imgs = [...g.images];
                                    imgs.splice(i, 1);
                                    next[idx] = { ...g, images: imgs };
                                    setData({ ...data, galleries: next });
                                  }}
                                  className="inline-flex h-8 items-center justify-center rounded-full border border-red-500/25 bg-red-500/10 px-3 text-xs font-semibold text-red-200 transition hover:bg-red-500/15"
                                  type="button"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm text-white/60">
                      No images yet. Upload a few.
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "pages" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-white/70">
              Create simple content pages with text + lists.
            </div>
            <button
              onClick={() => {
                const title = "New Page";
                const slug = `new-page-${Math.floor(Math.random() * 1000)}`;
                setData({
                  ...data,
                  pages: [
                    {
                      slug,
                      title,
                      blocks: [{ type: "richText", content: "Write your page here." }],
                    },
                    ...data.pages,
                  ],
                });
              }}
              className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              + Add page
            </button>
          </div>

          <div className="grid gap-4">
            {data.pages.map((p, idx) => (
              <div key={p.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-lg font-semibold">{p.title}</div>
                  <button
                    onClick={() => {
                      const next = [...data.pages];
                      next.splice(idx, 1);
                      setData({ ...data, pages: next });
                    }}
                    className="inline-flex h-9 items-center justify-center rounded-full border border-red-500/25 bg-red-500/10 px-4 text-sm font-semibold text-red-200 transition hover:bg-red-500/15"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Title"
                    value={p.title}
                    onChange={(v) => {
                      const next = [...data.pages];
                      next[idx] = { ...p, title: v, slug: p.slug.startsWith("new-page-") ? slugify(v) || p.slug : p.slug };
                      setData({ ...data, pages: next });
                    }}
                  />
                  <Field
                    label="Slug (URL)"
                    value={p.slug}
                    onChange={(v) => {
                      const next = [...data.pages];
                      next[idx] = { ...p, slug: slugify(v) || p.slug };
                      setData({ ...data, pages: next });
                    }}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold">Blocks</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          const next = [...data.pages];
                          next[idx] = { ...p, blocks: [...p.blocks, { type: "richText", content: "New paragraph." }] };
                          setData({ ...data, pages: next });
                        }}
                        className="inline-flex h-9 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        + Text
                      </button>
                      <button
                        onClick={() => {
                          const next = [...data.pages];
                          next[idx] = { ...p, blocks: [...p.blocks, { type: "list", title: "List title", items: ["Item 1", "Item 2"] }] };
                          setData({ ...data, pages: next });
                        }}
                        className="inline-flex h-9 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        + List
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    {p.blocks.map((b: PageBlock, bi: number) => (
                      <div key={bi} className="rounded-2xl border border-white/10 bg-black/30 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="text-xs font-semibold text-white/70">
                            {b.type === "richText" ? "Text" : "List"}
                          </div>
                          <button
                            onClick={() => {
                              const next = [...data.pages];
                              const blocks = [...p.blocks];
                              blocks.splice(bi, 1);
                              next[idx] = { ...p, blocks };
                              setData({ ...data, pages: next });
                            }}
                            className="inline-flex h-8 items-center justify-center rounded-full border border-white/10 bg-white/5 px-3 text-xs font-semibold text-white/80 hover:bg-white/10"
                          >
                            Remove
                          </button>
                        </div>

                        {b.type === "richText" ? (
                          <Textarea
                            label="Content"
                            value={b.content}
                            onChange={(v) => {
                              const next = [...data.pages];
                              const blocks = [...p.blocks];
                              blocks[bi] = { ...b, content: v };
                              next[idx] = { ...p, blocks };
                              setData({ ...data, pages: next });
                            }}
                          />
                        ) : (
                          <div className="space-y-3">
                            <Field
                              label="List title"
                              value={b.title ?? ""}
                              onChange={(v) => {
                                const next = [...data.pages];
                                const blocks = [...p.blocks];
                                blocks[bi] = { ...b, title: v };
                                next[idx] = { ...p, blocks };
                                setData({ ...data, pages: next });
                              }}
                            />
                            <Textarea
                              label="Items (one per line)"
                              value={(b.items ?? []).join("\n")}
                              onChange={(v) => {
                                const items = v
                                  .split("\n")
                                  .map((s) => s.trim())
                                  .filter(Boolean);
                                const next = [...data.pages];
                                const blocks = [...p.blocks];
                                blocks[bi] = { ...b, items };
                                next[idx] = { ...p, blocks };
                                setData({ ...data, pages: next });
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <details className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <summary className="cursor-pointer select-none text-sm font-semibold">
          Advanced: raw JSON (read-only preview)
        </summary>
        <pre className="mt-4 max-h-[340px] overflow-auto rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-white/70">
          {JSON.stringify(JSON.parse(dirtyJson), null, 2)}
        </pre>
      </details>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block space-y-2">
      <div className="text-sm font-semibold">{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-2xl border border-white/10 bg-black/40 px-4 text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-white/20"
      />
    </label>
  );
}

function Textarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block space-y-2">
      <div className="text-sm font-semibold">{label}</div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full resize-y rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-white/20"
      />
    </label>
  );
}

