import { Container } from "@/components/brand/Container";
import { EventBookingForm } from "@/components/forms/EventBookingForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { OrganizationSidebar } from "@/components/pages/OrganizationSidebar";
import { Link } from "@/i18n/navigation";
import { formatDate, tx } from "@/lib/localize";
import { getPage } from "@/services/contentService";
import type { EventItem, Locale } from "@/types/content";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export async function EventDetailPage({
  event,
  locale,
}: {
  event: EventItem;
  locale: Locale;
}) {
  const [page, t, th] = await Promise.all([
    getPage("events"),
    getTranslations({ locale, namespace: "Events" }),
    getTranslations({ locale, namespace: "Header" }),
  ]);
  const title = tx(event.title, locale);
  const content = tx(event.content, locale).split(/\n{2,}/);
  const date = event.startsAt
    ? formatDate(event.startsAt, locale)
    : t("dateTbd");
  const statusStyles = {
    ongoing: "bg-primary text-on-emerald",
    upcoming: "bg-accent text-accent-foreground",
    closed: "bg-secondary text-muted-foreground",
  } as const;

  return (
    <>
      <PageHeader
        title={title}
        crumbs={[
          { label: th("home"), href: "/" },
          {
            label: page ? tx(page.title, locale) : t("latestEvents"),
            href: "/events",
          },
          { label: title },
        ]}
      />
      <section className="section-y bg-background">
        <Container className="grid items-start gap-12 lg:grid-cols-12">
          <article className="flex min-w-0 flex-col gap-8 lg:col-span-8">
            <div className="relative aspect-video overflow-hidden rounded-lg bg-secondary">
              <Image
                src={event.image}
                alt={tx(event.imageAlt, locale)}
                fill
                priority
                sizes="(min-width: 1024px) 850px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-md px-3 py-1.5 text-sm font-bold ${statusStyles[event.status]}`}
              >
                {t(event.status)}
              </span>
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays aria-hidden className="size-4 text-gold-deep" />
                {date}
              </span>
            </div>
            <ul className="grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-2">
              <li className="flex items-start gap-3">
                <Clock3
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-gold-deep"
                />
                <span>
                  <span className="block font-semibold text-foreground">
                    {t("time")}
                  </span>
                  <span className="text-muted-foreground">
                    {tx(event.time, locale) ||
                      tx(event.schedule, locale) ||
                      t("timeTbd")}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-gold-deep"
                />
                <span>
                  <span className="block font-semibold text-foreground">
                    {t("location")}
                  </span>
                  <span className="text-muted-foreground">
                    {tx(event.location, locale) || t("locationTbd")}
                  </span>
                </span>
              </li>
            </ul>
            <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
              {content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            {event.gallery.length ? (
              <section
                aria-labelledby="event-gallery-title"
                className="flex flex-col gap-5"
              >
                <h2 id="event-gallery-title" className="text-2xl text-primary">
                  {t("gallery")}
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {event.gallery.map((photo, index) => (
                    <li
                      key={`${photo.image}-${index}`}
                      className="relative aspect-4/3 overflow-hidden rounded-lg bg-secondary"
                    >
                      <Image
                        src={photo.image}
                        alt={tx(photo.alt, locale)}
                        fill
                        sizes="(min-width: 640px) 400px, 90vw"
                        className="object-cover"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {event.status === "closed" ? (
              <p className="rounded-md border border-border bg-secondary p-4 text-muted-foreground">
                {t("bookingClosed")}
              </p>
            ) : (
              <EventBookingForm />
            )}
            <Link
              href="/events"
              className="w-fit font-semibold text-primary hover:underline"
            >
              {t("backToEvents")}
            </Link>
          </article>
          <OrganizationSidebar locale={locale} excludeEvent={event.slug} />
        </Container>
      </section>
    </>
  );
}
