import { MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LogoBadge } from "@/components/brand/LogoBadge";
import { Container } from "@/components/brand/Container";
import { SocialIcon, socialLabels } from "@/components/icons/social";
import { getSettings } from "@/services/contentService";
import { tx } from "@/lib/localize";
import type { Locale } from "@/types/content";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MainNav, type NavView } from "./MainNav";
import { PrayerDropdown } from "./PrayerDropdown";

/** Transparent header laid over the first dark block (hero or page header). */
export async function SiteHeader({ locale }: { locale: Locale }) {
  const [settings, t] = await Promise.all([getSettings(), getTranslations({ locale, namespace: "Header" })]);
  const tp = await getTranslations({ locale, namespace: "Prayer" });

  const nav: NavView[] = settings.nav.map((item) => ({
    id: item.id,
    label: tx(item.label, locale),
    href: item.href,
    children: item.children?.map((c) => ({ id: c.id, label: tx(c.label, locale), href: c.href })),
  }));

  return (
    <header className="on-dark absolute inset-x-0 top-0 z-40 text-on-emerald">
      <Container className="relative">
        <LogoBadge src={settings.logo} alt={tx(settings.orgName, locale)} className="absolute top-0 left-5 lg:left-8" />

        <div className="flex min-h-24 items-center justify-end lg:min-h-0 lg:flex-col lg:items-stretch lg:justify-start lg:pl-[17rem]">
          <div className="hidden h-20 items-center justify-between lg:flex">
            <div className="flex items-center gap-8 text-sm font-semibold">
              <a href={`tel:${settings.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-accent">
                <Phone aria-hidden className="size-4" />
                {t("callUs")} {settings.contact.phone}
              </a>
              <span className="flex items-center gap-2">
                <MapPin aria-hidden className="size-4" />
                {tx(settings.contact.shortAddress, locale)}
              </span>
            </div>
            <div className="flex items-center gap-5">
              <ul className="flex items-center divide-x divide-on-emerald/30">
                {settings.social.map((s) => (
                  <li key={s.platform} className="px-3 first:pl-0 last:pr-0">
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={socialLabels[s.platform]} className="block hover:text-accent">
                      <SocialIcon platform={s.platform} className="size-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
              <LanguageSwitcher />
            </div>
          </div>

          <div className="flex items-center justify-between lg:h-20">
            <MainNav items={nav} labels={{ menu: t("menu"), close: t("close"), primary: t("primaryNav") }} />
            {settings.prayerTimes.visible ? (
              <div className="hidden lg:block">
                <PrayerDropdown
                  label={t("namazTimings")}
                  beginsLabel={tp("begins")}
                  iqamahLabel={tp("iqamah")}
                  items={settings.prayerTimes.items.map((p) => ({ id: p.id, name: tx(p.name, locale), begins: p.begins, iqamah: p.iqamah }))}
                />
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </header>
  );
}
