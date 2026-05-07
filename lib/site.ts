import { promises as fs } from "node:fs";
import path from "node:path";

export type SiteData = {
  brand: {
    name: string;
    tagline: string;
    location?: string;
    email?: string;
    instagram?: string;
    behance?: string;
  };
  hero: { headline: string; subheadline: string };
  featuredGallerySlugs: string[];
  galleries: Array<{
    slug: string;
    title: string;
    description?: string;
    coverImage?: string;
    images: string[];
  }>;
  pages: Array<{
    slug: string;
    title: string;
    blocks: Array<
      | { type: "richText"; content: string }
      | { type: "list"; title?: string; items: string[] }
    >;
  }>;
};

const CONTENT_PATH = path.join(process.cwd(), "content", "site.json");

export async function readSiteData(): Promise<SiteData> {
  const raw = await fs.readFile(CONTENT_PATH, "utf8");
  return JSON.parse(raw) as SiteData;
}

export async function writeSiteData(data: SiteData): Promise<void> {
  const dir = path.dirname(CONTENT_PATH);
  await fs.mkdir(dir, { recursive: true });
  const tmp = path.join(dir, `site.${Date.now()}.tmp.json`);
  await fs.writeFile(tmp, JSON.stringify(data, null, 2) + "\n", "utf8");
  await fs.rename(tmp, CONTENT_PATH);
}

