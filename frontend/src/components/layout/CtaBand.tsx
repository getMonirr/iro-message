import { Container } from "@/components/brand/Container";
import { GeometricPattern } from "@/components/brand/GeometricPattern";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { Link } from "@/i18n/navigation";
import { tx } from "@/lib/localize";
import type { Locale, SiteSettings } from "@/types/content";

export function CtaBand({ cta, locale }: { cta: SiteSettings["footerCta"]; locale: Locale }) {
  if (!cta.visible) return null;
  return (
    <section className="on-dark relative isolate overflow-hidden bg-emerald-deep py-16 text-on-emerald">
      <GeometricPattern className="-z-10 text-on-emerald opacity-[0.06]" />
      <Container className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
        <SectionHeading align="left" tone="dark" eyebrow={tx(cta.eyebrow, locale)} title={tx(cta.title, locale)} className="max-w-3xl" />
        <Button asChild variant="gold" size="lg">
          <Link href={cta.href}>{tx(cta.buttonLabel, locale)}</Link>
        </Button>
      </Container>
    </section>
  );
}
