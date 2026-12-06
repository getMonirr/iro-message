"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/content";
import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useTransition } from "react";

const languageKeys: Record<Locale, "english" | "bangla"> = {
  en: "english",
  bn: "bangla",
};
const codeKeys: Record<Locale, "englishCode" | "banglaCode"> = {
  en: "englishCode",
  bn: "banglaCode",
};

function LocaleFlag({ locale }: { locale: Locale }) {
  if (locale === "bn") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 60 36"
        className="h-5 w-8 overflow-hidden rounded-sm border border-foreground/20"
      >
        <rect width="60" height="36" className="fill-primary" />
        <circle cx="27" cy="18" r="10" className="fill-destructive" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 36"
      className="h-5 w-8 overflow-hidden rounded-sm border border-foreground/20"
    >
      <rect width="60" height="36" fill="#012169" />
      <path d="M0 0 60 36M60 0 0 36" stroke="#fff" strokeWidth="7" />
      <path d="M0 0 60 36M60 0 0 36" stroke="#c8102e" strokeWidth="3" />
      <path d="M30 0v36M0 18h60" stroke="#fff" strokeWidth="12" />
      <path d="M30 0v36M0 18h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

export function LanguageSwitcher({
  className,
  dropUp = true,
}: {
  className?: string;
  dropUp?: boolean;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Header");
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const dropdownRef = useRef<HTMLDetailsElement>(null);

  const changeLocale = (nextLocale: Locale) => {
    dropdownRef.current?.removeAttribute("open");
    if (nextLocale !== locale) {
      startTransition(() => router.replace(pathname, { locale: nextLocale }));
    }
  };

  return (
    <details ref={dropdownRef} className={cn("relative", className)}>
      <summary
        aria-label={`${t("language")}: ${t(languageKeys[locale])}`}
        className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-sm px-2 text-base font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden"
      >
        <LocaleFlag locale={locale} />
        <span>{t(codeKeys[locale])}</span>
        <ChevronDown aria-hidden="true" className="size-4" />
      </summary>
      <ul
        className={cn(
          "absolute right-0 z-50 min-w-32 rounded-md border border-border bg-background p-1 text-foreground shadow-lg",
          dropUp ? "bottom-full mb-2" : "top-full mt-2",
        )}
      >
        {(["en", "bn"] as const).map((nextLocale) => (
          <li key={nextLocale}>
            <button
              type="button"
              lang={nextLocale}
              aria-label={t(languageKeys[nextLocale])}
              aria-current={nextLocale === locale ? "true" : undefined}
              disabled={pending}
              onClick={() => changeLocale(nextLocale)}
              className="flex min-h-11 w-full items-center gap-2 rounded-sm px-3 py-2 text-base font-semibold hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <LocaleFlag locale={nextLocale} />
              {t(codeKeys[nextLocale])}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
