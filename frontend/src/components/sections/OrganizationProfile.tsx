import { Container } from "@/components/brand/Container";
import { GeometricPattern } from "@/components/brand/GeometricPattern";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { tx } from "@/lib/localize";
import type { Locale, OrganizationProfileData } from "@/types/content";
import { CheckCircle2, Sprout, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function OrganizationProfile({
  data,
  locale,
}: {
  data: OrganizationProfileData;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "OrganizationProfile" });
  const nf = new Intl.NumberFormat(locale === "bn" ? "bn-BD" : "en-US");

  return (
    <>
      <section className="section-y bg-background">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow={t("extendedEyebrow")}
              title={tx(data.extendedIntroduction.title, locale)}
              className="max-w-none"
            />
          </div>
          <div className="max-w-prose text-lg text-muted-foreground">
            {tx(data.extendedIntroduction.body, locale)
              .split(/\n{2,}/)
              .map((paragraph) => (
                <p key={paragraph} className="mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
          </div>
        </Container>
      </section>

      <section className="section-y bg-secondary">
        <Container>
          <SectionHeading
            eyebrow={t("commitmentsEyebrow")}
            title={tx(data.longTermCommitments.title, locale)}
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {data.longTermCommitments.items.map((item, index) => (
              <li
                key={item.id}
                className="flex min-h-40 flex-col gap-4 rounded-2xl border border-border bg-background p-5"
              >
                <span className="grid size-10 place-items-center rounded-full bg-primary font-display text-sm text-on-emerald">
                  {nf.format(index + 1)}
                </span>
                <p className="text-base text-foreground">
                  {tx(item.text, locale)}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-y bg-background">
        <Container>
          <SectionHeading
            eyebrow={t("principlesEyebrow")}
            title={tx(data.corePrinciples.title, locale)}
            intro={tx(data.corePrinciples.intro, locale)}
          />
          <ul className="mt-10 grid gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {data.corePrinciples.items.map((item) => (
              <li key={item.id} className="border-t-2 border-accent pt-5">
                <h3 className="mb-2 font-display text-xl text-primary">
                  {tx(item.title, locale)}
                </h3>
                <p className="text-muted-foreground">{tx(item.text, locale)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-y bg-secondary">
        <Container>
          <SectionHeading
            eyebrow={t("programsEyebrow")}
            title={tx(data.programs.title, locale)}
            intro={tx(data.programs.intro, locale)}
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.programs.items.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl text-primary">
                    {tx(item.title, locale)}
                  </h3>
                  <span
                    className={
                      item.status === "ongoing"
                        ? "shrink-0 rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-on-emerald"
                        : "shrink-0 rounded-md border border-accent px-2.5 py-1 text-xs font-semibold text-primary"
                    }
                  >
                    {item.status === "ongoing" ? t("ongoing") : t("planned")}
                  </span>
                </div>
                <p className="text-muted-foreground">{tx(item.text, locale)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="on-dark relative isolate overflow-hidden bg-primary py-14 text-on-emerald">
        <GeometricPattern className="-z-10 text-on-emerald opacity-[0.06]" />
        <Container>
          <SectionHeading
            align="left"
            eyebrow={t("achievementsEyebrow")}
            title={tx(data.achievements.title, locale)}
            intro={tx(data.achievements.intro, locale)}
            className="text-on-emerald"
          />
          <dl className="mt-8 grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {data.achievements.items.map((item) => (
              <div
                key={item.id}
                className="border-border/30 px-4 sm:border-r last:border-r-0"
              >
                <dd className="font-display text-4xl font-bold text-accent">
                  {nf.format(item.value)}
                  {item.suffix ?? ""}
                </dd>
                <dt className="mt-2 text-on-emerald/85">
                  {tx(item.label, locale)}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="section-y bg-background">
        <Container>
          <SectionHeading
            eyebrow={t("socialEyebrow")}
            title={tx(data.socialActivities.title, locale)}
            intro={tx(data.socialActivities.intro, locale)}
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.socialActivities.items.map((item, index) => {
              const Icon =
                index % 3 === 0
                  ? Sprout
                  : index % 3 === 1
                    ? Users
                    : CheckCircle2;
              return (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-2xl bg-secondary p-6"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-on-emerald">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <div>
                    <h3 className="mb-1 font-display text-lg text-primary">
                      {tx(item.title, locale)}
                    </h3>
                    <p className="text-muted-foreground">
                      {tx(item.text, locale)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </>
  );
}
