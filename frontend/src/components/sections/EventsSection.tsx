import { Container } from "@/components/brand/Container";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { EventCard } from "@/components/cards/EventCard";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { formatDate, tx } from "@/lib/localize";
import { listEvents } from "@/services/contentService";
import type { EventsSectionData, Locale } from "@/types/content";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function EventsSection({
  data,
  locale,
}: {
  data: EventsSectionData;
  locale: Locale;
}) {
  const [events, t] = await Promise.all([
    listEvents(data.limit),
    getTranslations({ locale, namespace: "Events" }),
  ]);

  return (
    <section
      className={`section-y ${data.background === "ivory" ? "bg-secondary" : "bg-background"}`}
    >
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow={tx(data.eyebrow, locale)}
            title={tx(data.title, locale)}
            intro={tx(data.intro, locale)}
          />
          <Button asChild variant="outline" className="shrink-0">
            <Link href={data.viewAll.href}>
              {tx(data.viewAll.label, locale)}
              <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
        </div>
        {events.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {events.map((event) => (
              <li key={event.id} className="min-w-0">
                <EventCard
                  title={tx(event.title, locale)}
                  excerpt={tx(event.excerpt, locale)}
                  image={event.image}
                  imageAlt={tx(event.imageAlt, locale)}
                  href={`/events/${event.slug}`}
                  status={event.status}
                  statusLabel={t(event.status)}
                  schedule={
                    tx(event.schedule, locale) ||
                    (event.startsAt
                      ? formatDate(event.startsAt, locale)
                      : t("dateTbd"))
                  }
                  time={tx(event.time, locale) || t("timeTbd")}
                  location={tx(event.location, locale) || t("locationTbd")}
                  readMore={t("viewDetails")}
                  locationLabel={t("location")}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-muted-foreground">{t("empty")}</p>
        )}
      </Container>
    </section>
  );
}
