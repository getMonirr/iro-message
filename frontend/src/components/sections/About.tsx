import { Container } from "@/components/brand/Container";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { tx } from "@/lib/localize";
import type { AboutData, Locale } from "@/types/content";
import { Eye, Gem, Target } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { VideoModal } from "./VideoModal";

const icons = { vision: Eye, mission: Target, values: Gem } as const;

export async function About({
  data,
  locale,
}: {
  data: AboutData;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Common" });
  const paragraphs = tx(data.description, locale).split(/\n{2,}/);
  return (
    <section className="section-y bg-background">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[5/5] overflow-hidden ">
          <Image
            src={data.image}
            alt={tx(data.imageAlt, locale)}
            fill
            sizes="(min-width: 1024px) 560px, 90vw"
            className="object-cover"
          />
          {data.videoUrl ? (
            <VideoModal
              url={data.videoUrl}
              label={t("playVideo")}
              closeLabel={t("closeVideo")}
            />
          ) : null}
        </div>
        <div className="flex flex-col gap-6">
          {data.showHeading !== false ? (
            <SectionHeading
              align="left"
              eyebrow={tx(data.eyebrow, locale)}
              title={tx(data.title, locale)}
              className="max-w-none"
            />
          ) : null}
          <div className="flex max-w-prose flex-col gap-4 text-lg text-muted-foreground">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {data.points.map((pt) => {
              const Icon = icons[pt.icon];
              return (
                <li
                  key={pt.id}
                  className="flex gap-4 rounded-2xl bg-secondary p-5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-lg text-primary">
                      {tx(pt.title, locale)}
                    </h3>
                    <p className="text-muted-foreground">
                      {tx(pt.text, locale)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          {data.cta ? (
            <Button asChild size="lg" className="self-start">
              <Link href={data.cta.href}>{tx(data.cta.label, locale)}</Link>
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
