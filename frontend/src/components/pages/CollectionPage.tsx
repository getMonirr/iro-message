import { Container } from "@/components/brand/Container";
import { EventCard } from "@/components/cards/EventCard";
import { PersonCard } from "@/components/cards/PersonCard";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { dayAndMonth, tx } from "@/lib/localize";
import {
  getPage,
  listEvents,
  listPeople,
  listPrograms,
} from "@/services/contentService";
import type { Locale } from "@/types/content";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

/** Generic list page for events, scholars and programs. */
export async function CollectionPage({
  kind,
  locale,
}: {
  kind: "events" | "scholars" | "programs";
  locale: Locale;
}) {
  const [page, t, th] = await Promise.all([
    getPage(kind),
    getTranslations({ locale, namespace: "Common" }),
    getTranslations({ locale, namespace: "Header" }),
  ]);
  const tp = await getTranslations({ locale, namespace: "Programs" });
  if (!page) notFound();

  let items: React.ReactNode[] = [];
  let cols = "lg:grid-cols-3";
  if (kind === "events") {
    items = (await listEvents()).map((e) => {
      const { day, month } = dayAndMonth(e.startsAt, locale);
      return (
        <EventCard
          key={e.id}
          title={tx(e.title, locale)}
          excerpt={tx(e.excerpt, locale)}
          image={e.image}
          day={day}
          month={month}
          time={e.time}
          location={tx(e.location, locale)}
        />
      );
    });
  } else if (kind === "scholars") {
    cols = "lg:grid-cols-4";
    items = (await listPeople()).map((p) => (
      <PersonCard
        key={p.id}
        name={p.name}
        role={tx(p.role, locale)}
        photo={p.photo}
        social={p.social}
      />
    ));
  } else {
    items = (await listPrograms()).map((p) => (
      <ProgramCard
        key={p.id}
        title={tx(p.title, locale)}
        excerpt={tx(p.excerpt, locale)}
        image={p.image}
        imageAlt={tx(p.imageAlt, locale)}
        href={`/programs/${p.slug}`}
        readMore={tp("readMore")}
        status={tp(p.status)}
      />
    ));
  }

  return (
    <>
      <PageHeader
        title={tx(page.title, locale)}
        crumbs={[
          { label: th("home"), href: "/" },
          { label: tx(page.title, locale) },
        ]}
      />
      <section className="section-y bg-background">
        <Container>
          {items.length ? (
            <ul className={`grid gap-6 sm:grid-cols-2 ${cols}`}>
              {items.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-muted-foreground">{t("empty")}</p>
          )}
        </Container>
      </section>
    </>
  );
}
