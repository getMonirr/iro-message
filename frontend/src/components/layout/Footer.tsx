import { Container } from "@/components/brand/Container";
import { SocialIcon, socialLabels } from "@/components/icons/social";
import { Link } from "@/i18n/navigation";
import { tx } from "@/lib/localize";
import type { Locale, SiteSettings } from "@/types/content";
import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export async function Footer({
  settings,
  locale,
}: {
  settings: SiteSettings;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-forest text-on-emerald">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest">
        <Image
          src="/images/footer_bg_image.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-90 mix-blend-multiply"
        />
      </div>
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1fr_1.25fr_1.25fr_1fr] lg:gap-12 lg:py-28">
        <div className="relative mx-auto flex aspect-[184/281] w-36 items-center justify-center sm:mx-0 lg:w-40">
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-accent"
            style={{
              maskImage: "url('/images/logo_container_full_svg.svg')",
              WebkitMaskImage: "url('/images/logo_container_full_svg.svg')",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
            }}
          />
          <Image
            src={settings.logo}
            alt=""
            width={140}
            height={100}
            className="relative z-10 h-20 w-28 object-contain"
          />
        </div>

        <div>
          <h2 className="mb-5 font-display text-xl font-bold">
            {t("information")}
          </h2>
          <p className="max-w-sm leading-relaxed text-on-emerald/90">
            {tx(settings.footer.about, locale)}
          </p>
        </div>

        <div>
          <h2 className="mb-5 font-display text-xl font-bold">
            {t("contactUs")}
          </h2>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <Phone aria-hidden className="size-5" />
              </span>
              <a
                href={`tel:${settings.contact.phone.replace(/\s/g, "")}`}
                className="self-center hover:underline"
              >
                {settings.contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <Mail aria-hidden className="size-5" />
              </span>
              <a
                href={`mailto:${settings.contact.email}`}
                className="self-center break-all hover:underline"
              >
                {settings.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <MapPin aria-hidden className="size-5" />
              </span>
              <span className="self-center">
                {tx(settings.contact.address, locale)}
              </span>
            </li>
          </ul>
        </div>

        <nav aria-label={t("quickLinks")}>
          <h2 className="mb-5 font-display text-xl font-bold">
            {t("quickLinks")}
          </h2>
          <ul className="flex flex-col gap-3">
            {settings.footer.quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex items-start gap-2 hover:text-accent hover:underline"
                >
                  <ChevronRight
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-accent"
                  />
                  {tx(l.label, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-on-emerald/20">
        <Container className="flex flex-col items-center justify-between gap-5 py-5 text-sm sm:flex-row">
          <p className="text-center text-on-emerald/90">
            © {new Date().getFullYear()} {tx(settings.footer.copyright, locale)}
          </p>
          <ul className="flex flex-wrap justify-center">
            {settings.social.map((s, index) => (
              <li
                key={s.platform}
                className={
                  index > 0 ? "border-l border-on-emerald/40 pl-4" : ""
                }
              >
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={socialLabels[s.platform]}
                  className="grid size-9 place-items-center text-on-emerald transition-colors hover:text-accent focus-visible:rounded-sm"
                >
                  <SocialIcon platform={s.platform} className="size-6" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
