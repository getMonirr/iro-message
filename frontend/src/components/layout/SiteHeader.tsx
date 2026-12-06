import { Container } from "@/components/brand/Container";
import { LogoBadge } from "@/components/brand/LogoBadge";
import { SocialIcon, socialLabels } from "@/components/icons/social";
import { tx } from "@/lib/localize";
import { getSettings } from "@/services/contentService";
import type { Locale } from "@/types/content";
import { MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { MainNav, type NavView } from "./MainNav";
import { ScrolledHeader } from "./ScrolledHeader";

/** Two-row header laid over the first dark block, with a compact nav on scroll. */
export async function SiteHeader({ locale }: { locale: Locale }) {
  const [settings, t] = await Promise.all([
    getSettings(),
    getTranslations({ locale, namespace: "Header" }),
  ]);

  const nav: NavView[] = settings.nav.map((item) => ({
    id: item.id,
    label: tx(item.label, locale),
    href: item.href,
    children: item.children?.map((c) => ({
      id: c.id,
      label: tx(c.label, locale),
      href: c.href,
    })),
  }));
  const navLabels = {
    menu: t("menu"),
    close: t("close"),
    primary: t("primaryNav"),
  };
  const logoAlt = tx(settings.orgName, locale);

  return (
    <>
      <header className="on-dark absolute inset-x-0 top-0 z-40 hidden bg-background text-primary lg:block lg:bg-transparent lg:text-on-emerald">
        <Container className="relative h-12 lg:h-54">
          <LogoBadge
            src={settings.logo}
            alt={logoAlt}
            className="absolute top-0 left-5 z-10 h-18 w-17.25 sm:left-7 lg:left-8 lg:h-54 lg:w-52"
          />
          <div className="absolute inset-x-0 top-0 flex h-12 items-center justify-end px-5 sm:px-7 lg:inset-x-auto lg:top-0 lg:right-8 lg:left-68 lg:flex lg:h-34 lg:flex-col lg:px-0">
            <div className="hidden h-17 w-full items-center justify-between lg:flex">
              <div className="flex items-center gap-8 text-sm font-semibold">
                <a
                  href={`tel:${settings.contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 hover:text-accent"
                >
                  <Phone aria-hidden className="size-4" />
                  {t("callUs")} {settings.contact.phone}
                </a>
                <span className="flex items-center gap-2">
                  <MapPin aria-hidden className="size-4" />
                  {tx(settings.contact.shortAddress, locale)}
                </span>
              </div>
              <ul className="flex items-center divide-x divide-current/30">
                {settings.social.map((s) => (
                  <li key={s.platform} className="px-4 first:pl-0 last:pr-0">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialLabels[s.platform]}
                      className="block text-base font-bold hover:text-accent"
                    >
                      <SocialIcon
                        platform={s.platform}
                        className="size-6 font-bold"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex h-12 w-full items-center justify-end lg:h-17 lg:justify-between">
              <MainNav
                items={nav}
                labels={navLabels}
                showDesktopMenuButton
                donationLabel={t("donation")}
              />
            </div>
          </div>
        </Container>
      </header>
      <ScrolledHeader
        logo={settings.logo}
        logoAlt={logoAlt}
        items={nav}
        social={settings.social}
        labels={navLabels}
        donationLabel={t("donation")}
      />
    </>
  );
}
