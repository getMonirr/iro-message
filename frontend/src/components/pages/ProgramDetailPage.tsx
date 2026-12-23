import { Container } from "@/components/brand/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { OrganizationSidebar } from "@/components/pages/OrganizationSidebar";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { tx } from "@/lib/localize";
import type { Locale, Program } from "@/types/content";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export async function ProgramDetailPage({
  program,
  locale,
}: {
  program: Program;
  locale: Locale;
}) {
  const [t, th] = await Promise.all([
    getTranslations({ locale, namespace: "Programs" }),
    getTranslations({ locale, namespace: "Header" }),
  ]);
  const title = tx(program.title, locale);

  return (
    <>
      <PageHeader
        title={title}
        crumbs={[
          { label: th("home"), href: "/" },
          { label: t("viewAll"), href: "/programs" },
          { label: title },
        ]}
      />
      <section className="section-y bg-background">
        <Container className="grid items-start gap-12 lg:grid-cols-12">
          <article className="flex min-w-0 flex-col gap-6 lg:col-span-8">
            <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-secondary">
              <Image
                src={program.image}
                alt={tx(program.imageAlt, locale)}
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover"
              />
            </div>
            <span className="rounded-md bg-secondary px-3 py-1.5 text-sm font-semibold text-foreground">
              {t(program.status)}
            </span>
            <p className="text-xl leading-relaxed text-primary">
              {tx(program.excerpt, locale)}
            </p>
            <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
              {tx(program.description, locale)
                .split(/\n{2,}/)
                .map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
            <Button asChild variant="outline" className="mt-2">
              <Link href="/programs">{t("backToPrograms")}</Link>
            </Button>
          </article>
          <OrganizationSidebar locale={locale} />
        </Container>
      </section>
    </>
  );
}
