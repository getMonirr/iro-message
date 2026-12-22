import { Container } from "@/components/brand/Container";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { tx } from "@/lib/localize";
import { cn } from "@/lib/utils";
import { listPrograms } from "@/services/contentService";
import type { Locale, ProgramsSectionData } from "@/types/content";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function Programs({
  data,
  locale,
}: {
  data: ProgramsSectionData;
  locale: Locale;
}) {
  const [programs, t] = await Promise.all([
    listPrograms(Math.min(data.limit, 6)),
    getTranslations({ locale, namespace: "Programs" }),
  ]);

  return (
    <section
      className={cn(
        "section-y",
        data.background === "light" ? "bg-secondary" : "bg-background",
      )}
    >
      <Container className="flex flex-col gap-10">
        <ul
          className={cn(
            "grid items-stretch gap-6 sm:grid-cols-2",
            data.columns === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {programs.map((program) => (
            <li key={program.id}>
              <ProgramCard
                title={tx(program.title, locale)}
                excerpt={tx(program.excerpt, locale)}
                image={program.image}
                imageAlt={tx(program.imageAlt, locale)}
                href={`/programs/${program.slug}`}
                readMore={t("readMore")}
                status={t(program.status)}
              />
            </li>
          ))}
        </ul>
        <div className="flex justify-center border-t border-border pt-8">
          <Button asChild size="lg" variant="outline">
            <Link href="/programs">
              {t("viewAll")}
              <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
