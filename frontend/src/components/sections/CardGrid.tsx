import { getTranslations } from "next-intl/server";
import { Container } from "@/components/brand/Container";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { tx } from "@/lib/localize";
import { cn } from "@/lib/utils";
import { listPrograms } from "@/services/contentService";
import type { CardGridData, Locale } from "@/types/content";

export async function CardGrid({ data, locale }: { data: CardGridData; locale: Locale }) {
  const [programs, t] = await Promise.all([listPrograms(data.limit), getTranslations({ locale, namespace: "Common" })]);
  return (
    <section className={cn("section-y", data.background === "ivory" ? "bg-secondary" : "bg-background")}>
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow={tx(data.eyebrow, locale)} title={tx(data.title, locale)} intro={tx(data.intro, locale)} />
        <ul className={cn("grid gap-6 sm:grid-cols-2", data.columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {programs.map((p) => (
            <li key={p.id}>
              <ProgramCard title={tx(p.title, locale)} excerpt={tx(p.excerpt, locale)} image={p.image} href="/programs" readMore={t("readMore")} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
