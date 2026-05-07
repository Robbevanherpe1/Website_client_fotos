import Link from "next/link";
import { redirect } from "next/navigation";
import AdminEditor from "./AdminEditor";
import { isAdminRequestAuthed } from "@/lib/adminAuth";
import { readSiteData } from "@/lib/site";

export default async function AdminPage() {
  if (!(await isAdminRequestAuthed())) redirect("/admin/login");
  const initial = await readSiteData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="text-sm text-white/70 hover:text-white">
          ← Back to site
        </Link>
        <div className="text-xs text-white/60">
          Changes save to <code className="text-white/80">content/site.json</code>
        </div>
      </div>

      <AdminEditor initial={initial} />
    </div>
  );
}

