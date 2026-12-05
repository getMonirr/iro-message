import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { formatDate, tx } from "@/lib/localize";
import { listPosts } from "@/services/contentService";
import type { Locale, PostType } from "@/types/content";

export async function PostSidebar({ type, locale }: { type: PostType; locale: Locale }) {
  const [recent, t] = await Promise.all([listPosts({ type, limit: 4 }), getTranslations({ locale, namespace: "Common" })]);
  const categories = Array.from(new Set(recent.map((p) => tx(p.category, locale))));
  return (
    <aside className="flex flex-col gap-8 lg:sticky lg:top-8 lg:col-span-4 lg:self-start">
      <div className="rounded-2xl bg-secondary p-6">
        <h2 className="mb-4 text-xl text-primary">{t("recentPosts")}</h2>
        <ul className="flex flex-col divide-y">
          {recent.map((p) => (
            <li key={p.id} className="py-3 first:pt-0 last:pb-0">
              <Link href={`/${p.type}/${p.slug}`} className="font-bold hover:text-primary hover:underline">
                {tx(p.title, locale)}
              </Link>
              <p className="text-sm text-muted-foreground">{formatDate(p.publishedAt, locale)}</p>
            </li>
          ))}
        </ul>
      </div>
      {categories.length ? (
        <div className="rounded-2xl bg-secondary p-6">
          <h2 className="mb-4 text-xl text-primary">{t("categories")}</h2>
          <ul className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <li key={c} className="rounded-full border bg-background px-3 py-1 text-sm font-semibold">
                {c}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </aside>
  );
}
