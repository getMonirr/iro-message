import { tx } from "@/lib/localize";
import type { Locale, Section } from "@/types/content";
import { About } from "./About";
import { CardGrid } from "./CardGrid";
import { CollectionFeed } from "./CollectionFeed";
import { Contact } from "./Contact";
import { EventsSection } from "./EventsSection";
import { Hero } from "./Hero";
import { OrganizationProfile } from "./OrganizationProfile";
import { PrayerTimes } from "./PrayerTimes";
import { Programs } from "./Programs";
import { RichText } from "./RichText";
import { SectionStarter } from "./SectionStarter";
import { Stats } from "./Stats";

/**
 * Maps each section `type` to its component. To add a section type:
 * types/content.ts -> component -> a case here -> admin editor -> data/pages.ts -> messages.
 */
export async function SectionRenderer({
  sections,
  locale,
}: {
  sections: Section[];
  locale: Locale;
}) {
  return (
    <>
      {sections
        .filter((s) => s.visible)
        .map((section) => {
          switch (section.type) {
            case "hero":
              return (
                <Hero
                  key={section.id}
                  backgroundImage={section.data.backgroundImage}
                  bottomDecoration={section.data.bottomDecoration}
                  slides={section.data.slides.map((s) => ({
                    id: s.id,
                    image: s.image,
                    imageAlt: tx(s.imageAlt, locale),
                    title: tx(s.title, locale),
                    subtitle: tx(s.subtitle, locale),
                    ctaLabel: tx(s.cta.label, locale),
                    ctaHref: s.cta.href,
                  }))}
                />
              );
            case "sectionStarter":
              return (
                <SectionStarter
                  key={section.id}
                  id={section.id}
                  data={section.data}
                  locale={locale}
                />
              );
            case "about":
              return (
                <About key={section.id} data={section.data} locale={locale} />
              );
            case "stats":
              return (
                <Stats key={section.id} data={section.data} locale={locale} />
              );
            case "cardGrid":
              return (
                <CardGrid
                  key={section.id}
                  data={section.data}
                  locale={locale}
                />
              );
            case "programs":
              return (
                <Programs
                  key={section.id}
                  data={section.data}
                  locale={locale}
                />
              );
            case "prayerTimes":
              return (
                <PrayerTimes
                  key={section.id}
                  data={section.data}
                  locale={locale}
                />
              );
            case "events":
              return (
                <EventsSection
                  key={section.id}
                  data={section.data}
                  locale={locale}
                />
              );
            case "collectionFeed":
              return (
                <CollectionFeed
                  key={section.id}
                  data={section.data}
                  locale={locale}
                />
              );
            case "richText":
              return (
                <RichText
                  key={section.id}
                  data={section.data}
                  locale={locale}
                />
              );
            case "organizationProfile":
              return (
                <OrganizationProfile
                  key={section.id}
                  data={section.data}
                  locale={locale}
                />
              );
            case "contact":
              return (
                <Contact key={section.id} data={section.data} locale={locale} />
              );
            default: {
              const exhaustive: never = section;
              return exhaustive;
            }
          }
        })}
    </>
  );
}
