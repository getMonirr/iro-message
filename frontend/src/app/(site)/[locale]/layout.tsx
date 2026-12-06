import { CtaBand } from "@/components/layout/CtaBand";
import { Footer } from "@/components/layout/Footer";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { tx } from "@/lib/localize";
import { getSettings } from "@/services/contentService";
import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import "../../globals.css";

// Mock data lives in memory, so render on request. Switch to tagged revalidation with the backend.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const settings = await getSettings();
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title: {
      default: tx(settings.seo.siteTitle, locale),
      template: `%s | ${settings.orgShortName}`,
    },
    description: tx(settings.seo.description, locale),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const [settings, t] = await Promise.all([
    getSettings(),
    getTranslations({ locale, namespace: "Common" }),
  ]);

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-bold focus:text-accent-foreground"
          >
            {t("skipToContent")}
          </a>
          <SiteHeader locale={locale} />
          <div className="fixed right-4 bottom-4 z-40 rounded-sm bg-background px-2 py-1 shadow-md sm:right-6 sm:bottom-6">
            <LanguageSwitcher />
          </div>
          <main id="main">{children}</main>
          <CtaBand cta={settings.footerCta} locale={locale} />
          <Footer settings={settings} locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
