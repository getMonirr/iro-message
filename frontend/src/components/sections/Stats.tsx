import { Container } from "@/components/brand/Container";
import { GeometricPattern } from "@/components/brand/GeometricPattern";
import { tx } from "@/lib/localize";
import type { Locale, StatIcon, StatsData } from "@/types/content";
import {
  Award,
  BookOpen,
  Building2,
  GraduationCap,
  HeartHandshake,
  School,
  Trees,
  UsersRound,
} from "lucide-react";
import Image from "next/image";

const icons = {
  bookOpen: BookOpen,
  readers: UsersRound,
  learners: GraduationCap,
  centers: Building2,
  families: HeartHandshake,
  competition: Award,
  trees: Trees,
  institutions: School,
} satisfies Record<StatIcon, typeof BookOpen>;

const achievementTilePositions = [
  "xl:col-start-1 xl:row-start-1 xl:row-span-2",
  "xl:col-start-1 xl:row-start-3",
  "xl:col-start-2 xl:row-start-1",
  "xl:col-start-2 xl:row-start-2 xl:row-span-2",
];

export function Stats({ data, locale }: { data: StatsData; locale: Locale }) {
  const nf = new Intl.NumberFormat(locale === "bn" ? "bn-BD" : "en-US");

  if (data.layout === "achievement-grid") {
    return (
      <section className="section-y bg-background">
        <Container>
          <dl className="grid gap-5 xl:min-h-[36rem] xl:grid-cols-2 xl:grid-rows-3">
            {data.items.map((item, index) => {
              const Icon = item.icon ? icons[item.icon] : Award;
              const darkTile = index === 0 || index === 3;
              return (
                <div
                  key={item.id}
                  className={`relative isolate flex min-h-40 flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 ${achievementTilePositions[index] ?? ""} ${
                    index === 0
                      ? "bg-primary text-on-emerald"
                      : index === 1
                        ? "bg-accent text-accent-foreground"
                        : index === 2
                          ? "bg-secondary text-foreground"
                          : "bg-emerald-deep text-on-emerald"
                  }`}
                >
                  {item.image ? (
                    <>
                      <Image
                        src={item.image}
                        alt={item.imageAlt ? tx(item.imageAlt, locale) : ""}
                        fill
                        sizes="(min-width: 1280px) 50vw, 100vw"
                        className="-z-20 object-cover opacity-25"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-forest/90"
                      />
                    </>
                  ) : null}
                  <Icon
                    aria-hidden="true"
                    className={`absolute end-6 top-6 size-40 opacity-70 sm:end-8 sm:top-8 ${darkTile ? "text-accent" : "text-primary"}`}
                  />
                  <div className="relative flex max-w-[80%] flex-col">
                    <dt className="order-2 mt-3 text-lg font-semibold leading-snug sm:text-xl">
                      {tx(item.label, locale)}
                    </dt>
                    <dd className="order-1 font-display text-5xl font-bold leading-none sm:text-6xl">
                      {item.prefix ?? ""}
                      {nf.format(item.value)}
                      {item.suffix ?? ""}
                    </dd>
                    {item.description ? (
                      <dd className="order-3 mt-3 max-w-prose text-sm leading-relaxed opacity-85 sm:text-base">
                        {tx(item.description, locale)}
                      </dd>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>
    );
  }

  if (data.layout === "icon-grid") {
    return (
      <section className="section-y bg-secondary">
        <Container>
          <dl className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {data.items.map((item) => {
              const Icon = item.icon ? icons[item.icon] : Award;
              return (
                <div
                  key={item.id}
                  className="flex min-w-0 gap-4 border-b border-border py-6 first:pt-0 sm:border-b-0 sm:border-s sm:px-5 sm:first:ps-0 lg:py-4"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-on-emerald">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-base font-semibold leading-snug text-foreground">
                      {tx(item.label, locale)}
                    </dt>
                    <dd className="mt-2 font-display text-4xl font-bold leading-none text-primary">
                      {item.prefix ?? ""}
                      {nf.format(item.value)}
                      {item.suffix ?? ""}
                    </dd>
                    {item.description ? (
                      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {tx(item.description, locale)}
                      </dd>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>
    );
  }

  return (
    <section className="on-dark relative isolate overflow-hidden bg-primary py-14 text-on-emerald">
      <GeometricPattern className="-z-10 text-on-emerald opacity-[0.06]" />
      <Container>
        <dl className="grid gap-8 text-center sm:grid-cols-3 sm:divide-x sm:divide-on-emerald/20 rtl:sm:divide-x-reverse">
          {data.items.map((item) => (
            <div key={item.id} className="flex flex-col gap-1 px-4">
              <dt className="order-2 text-lg text-on-emerald/85">
                {tx(item.label, locale)}
              </dt>
              <dd className="order-1 font-display text-5xl font-bold text-accent">
                {item.prefix ?? ""}
                {nf.format(item.value)}
                {item.suffix ?? ""}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
