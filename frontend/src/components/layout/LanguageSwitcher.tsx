"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const labels: Record<string, string> = { en: "EN", bn: "বাংলা" };
const langNames: Record<string, string> = { en: "English", bn: "বাংলা" };

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("Header");
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div role="group" aria-label={t("language")} className={cn("flex items-center gap-1 text-sm font-bold", className)}>
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 ? <span aria-hidden className="h-4 w-px bg-current opacity-40" /> : null}
          <button
            type="button"
            lang={l}
            aria-label={langNames[l]}
            aria-current={l === locale ? "true" : undefined}
            disabled={pending}
            onClick={() => startTransition(() => router.replace(pathname, { locale: l }))}
            className={cn(
              "rounded px-2 py-1 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2",
              l === locale ? "text-accent" : "opacity-90",
            )}
          >
            {labels[l]}
          </button>
        </span>
      ))}
    </div>
  );
}
