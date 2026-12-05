import type { Locale, LocalizedText } from "@/types/content";

/** Resolve a bilingual field, falling back to English when Bangla is empty. */
export function tx(text: LocalizedText | undefined, locale: Locale): string {
  if (!text) return "";
  return text[locale] || text.en;
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function dayAndMonth(iso: string, locale: Locale): { day: string; month: string } {
  const d = new Date(iso);
  const tag = locale === "bn" ? "bn-BD" : "en-GB";
  return {
    day: new Intl.DateTimeFormat(tag, { day: "numeric" }).format(d),
    month: new Intl.DateTimeFormat(tag, { month: "short" }).format(d),
  };
}

export function asLocale(value: string): Locale {
  return value === "bn" ? "bn" : "en";
}
