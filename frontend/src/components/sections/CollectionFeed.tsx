import { Container } from "@/components/brand/Container";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { EventCard } from "@/components/cards/EventCard";
import { PersonCard } from "@/components/cards/PersonCard";
import { PostCard } from "@/components/cards/PostCard";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { dayAndMonth, formatDate, tx } from "@/lib/localize";
import { cn } from "@/lib/utils";
import {
  listEvents,
  listPeople,
  listPosts,
  listPrograms,
} from "@/services/contentService";
import type { CollectionFeedData, Locale, Post } from "@/types/content";
import { getTranslations } from "next-intl/server";

export function postHref(post: Post) {
  return `/${post.type}/${post.slug}`;
}

export async function CollectionFeed({
  data,
  locale,
}: {
  data: CollectionFeedData;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Common" });

  let items: React.ReactNode[] = [];
  let cols = "lg:grid-cols-3";

  if (data.collection === "blog" || data.collection === "news") {
    const posts = await listPosts({ type: data.collection, limit: data.limit });
    items = posts.map((p) => {
      const { day, month } = dayAndMonth(p.publishedAt, locale);
      return (
        <PostCard
          key={p.id}
          title={tx(p.title, locale)}
          excerpt={tx(p.excerpt, locale)}
          image={p.coverImage}
          href={postHref(p)}
          category={tx(p.category, locale)}
          author={p.author}
          day={day}
          month={month}
          readMore={t("readMore")}
        />
      );
    });
  } else if (data.collection === "events") {
    const events = await listEvents(data.limit);
    const te = await getTranslations({ locale, namespace: "Events" });
    items = events.map((e) => {
      return (
        <EventCard
          key={e.id}
          title={tx(e.title, locale)}
          excerpt={tx(e.excerpt, locale)}
          image={e.image}
          imageAlt={tx(e.imageAlt, locale)}
          href={`/events/${e.slug}`}
          status={e.status}
          statusLabel={te(e.status)}
          schedule={
            tx(e.schedule, locale) ||
            (e.startsAt ? formatDate(e.startsAt, locale) : te("dateTbd"))
          }
          time={tx(e.time, locale) || te("timeTbd")}
          location={tx(e.location, locale) || te("locationTbd")}
          locationLabel={te("location")}
          readMore={te("viewDetails")}
        />
      );
    });
  } else if (data.collection === "scholars") {
    const people = await listPeople(data.limit);
    cols = "lg:grid-cols-4";
    items = people.map((p) => (
      <PersonCard
        key={p.id}
        name={p.name}
        role={tx(p.role, locale)}
        photo={p.photo}
        social={p.social}
      />
    ));
  } else {
    const programs = await listPrograms(data.limit);
    cols = "lg:grid-cols-4";
    items = programs.map((p) => (
      <ProgramCard
        key={p.id}
        title={tx(p.title, locale)}
        excerpt={tx(p.excerpt, locale)}
        image={p.image}
        href="/programs"
        readMore={t("readMore")}
      />
    ));
  }

  return (
    <section
      className={cn(
        "section-y",
        data.background === "ivory" ? "bg-secondary" : "bg-background",
      )}
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={tx(data.eyebrow, locale)}
          title={tx(data.title, locale)}
          intro={tx(data.intro, locale)}
        />
        {items.length ? (
          <ul className={cn("grid gap-6 sm:grid-cols-2", cols)}>
            {items.map((node, i) => (
              <li key={i}>{node}</li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-muted-foreground">{t("empty")}</p>
        )}
        {data.viewAll ? (
          <div className="text-center">
            <Button asChild size="lg">
              <Link href={data.viewAll.href}>
                {tx(data.viewAll.label, locale)}
              </Link>
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
