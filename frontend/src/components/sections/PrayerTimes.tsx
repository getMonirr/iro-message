import { getTranslations } from "next-intl/server";
import { Container } from "@/components/brand/Container";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { tx } from "@/lib/localize";
import { getSettings } from "@/services/contentService";
import type { Locale, PrayerTimesData } from "@/types/content";

export async function PrayerTimes({ data, locale }: { data: PrayerTimesData; locale: Locale }) {
  const [settings, t] = await Promise.all([getSettings(), getTranslations({ locale, namespace: "Prayer" })]);
  if (!settings.prayerTimes.visible) return null;
  return (
    <section className="section-y bg-secondary">
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow={tx(data.eyebrow, locale)} title={tx(data.title, locale)} intro={tx(data.intro, locale)} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {settings.prayerTimes.items.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 rounded-2xl border bg-card p-6">
              <h3 className="text-xl text-primary">{tx(p.name, locale)}</h3>
              <dl className="grid grid-cols-2 gap-x-6 text-right">
                <div>
                  <dt className="text-xs font-bold text-muted-foreground">{t("begins")}</dt>
                  <dd className="font-bold">{p.begins}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-muted-foreground">{t("iqamah")}</dt>
                  <dd className="font-bold">{p.iqamah}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
