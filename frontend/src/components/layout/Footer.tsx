import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/brand/Container";
import { GeometricPattern } from "@/components/brand/GeometricPattern";
import { SocialIcon, socialLabels } from "@/components/icons/social";
import { Link } from "@/i18n/navigation";
import { tx } from "@/lib/localize";
import type { Locale, SiteSettings } from "@/types/content";

export async function Footer({ settings, locale }: { settings: SiteSettings; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-forest text-on-emerald">
      <GeometricPattern className="-z-10 text-on-emerald opacity-[0.05]" />
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="flex max-w-md flex-col gap-5">
          <div className="flex items-center gap-4">
            <span className="grid size-16 place-items-center rounded-xl bg-accent p-2">
              <Image src={settings.logo} alt="" width={160} height={120} className="h-auto w-full" />
            </span>
            <p className="font-display text-xl font-bold">{tx(settings.orgName, locale)}</p>
          </div>
          <p className="text-on-emerald/85">{tx(settings.footer.about, locale)}</p>
          <div>
            <p className="mb-2 text-sm font-bold text-accent">{t("followUs")}</p>
            <ul className="flex gap-3">
              {settings.social.map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialLabels[s.platform]}
                    className="grid size-10 place-items-center rounded-full border border-on-emerald/40 transition-colors hover:border-accent hover:text-accent"
                  >
                    <SocialIcon platform={s.platform} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav aria-label={t("quickLinks")}>
          <h2 className="mb-5 text-xl text-accent">{t("quickLinks")}</h2>
          <ul className="flex flex-col gap-3">
            {settings.footer.quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent hover:underline">
                  {tx(l.label, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-5 text-xl text-accent">{t("contactUs")}</h2>
          <ul className="flex flex-col gap-4">
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
              {tx(settings.contact.address, locale)}
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
              <a href={`tel:${settings.contact.phone.replace(/\s/g, "")}`} className="hover:underline">
                {settings.contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
              <a href={`mailto:${settings.contact.email}`} className="hover:underline">
                {settings.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-on-emerald/15">
        <Container className="py-5 text-center text-sm text-on-emerald/80">
          © {new Date().getFullYear()} {tx(settings.footer.copyright, locale)}
        </Container>
      </div>
    </footer>
  );
}
