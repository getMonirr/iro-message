import { getTranslations } from "next-intl/server";
import { Container } from "@/components/brand/Container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  const tc = await getTranslations("Common");
  return (
    <section className="on-dark bg-primary pt-44 pb-24 text-center text-on-emerald">
      <Container className="flex flex-col items-center gap-6">
        <h1 className="text-4xl">{t("title")}</h1>
        <p className="max-w-md text-lg text-on-emerald/90">{t("text")}</p>
        <Button asChild variant="gold" size="lg">
          <Link href="/">{tc("backHome")}</Link>
        </Button>
      </Container>
    </section>
  );
}
