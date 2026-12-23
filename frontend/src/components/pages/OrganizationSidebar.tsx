import { Link } from "@/i18n/navigation";
import { tx } from "@/lib/localize";
import { getSettings, listEvents } from "@/services/contentService";
import type { Locale } from "@/types/content";
import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export async function OrganizationSidebar({
  locale,
  excludeEvent,
}: {
  locale: Locale;
  excludeEvent?: string;
}) {
  const [settings, events, t] = await Promise.all([
    getSettings(),
    listEvents(5),
    getTranslations({ locale, namespace: "Events" }),
  ]);
  const relatedEvents = events
    .filter((event) => event.slug !== excludeEvent)
    .slice(0, 4);

  return (
    <aside className="flex flex-col gap-8 lg:sticky lg:top-8 lg:col-span-4 lg:self-start">
      <section className="border-b border-border pb-7">
        <h2 className="mb-3 text-xl text-primary">{t("aboutIRO")}</h2>
        <p className="text-muted-foreground">
          {tx(settings.footer.about, locale)}
        </p>
      </section>
      <section className="border-b border-border pb-7">
        <h2 className="mb-4 text-xl text-primary">{t("latestEvents")}</h2>
        {relatedEvents.length ? (
          <ul className="flex flex-col gap-4">
            {relatedEvents.map((event) => (
              <li key={event.id}>
                <Link
                  href={`/events/${event.slug}`}
                  className="group flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-md bg-secondary">
                    <Image
                      src={event.image}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-foreground group-hover:text-primary group-hover:underline">
                      {tx(event.title, locale)}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {tx(event.schedule, locale) || t("dateTbd")}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">{t("empty")}</p>
        )}
      </section>
      <section>
        <h2 className="mb-4 text-xl text-primary">{t("contactUs")}</h2>
        <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
          <li className="flex items-start gap-3">
            <Phone
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-gold-deep"
            />
            <a
              className="break-all hover:text-primary hover:underline"
              href={`tel:${settings.contact.phone}`}
            >
              {settings.contact.phone}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <Mail
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-gold-deep"
            />
            <a
              className="break-all hover:text-primary hover:underline"
              href={`mailto:${settings.contact.email}`}
            >
              {settings.contact.email}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <MapPin
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-gold-deep"
            />
            <span>{tx(settings.contact.address, locale)}</span>
          </li>
        </ul>
      </section>
    </aside>
  );
}
