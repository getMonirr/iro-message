import { Container } from "@/components/brand/Container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { tx } from "@/lib/localize";
import type { Locale, SiteSettings } from "@/types/content";
import Image from "next/image";

export function CtaBand({
  cta,
  locale,
}: {
  cta: SiteSettings["footerCta"];
  locale: Locale;
}) {
  if (!cta.visible) return null;
  return (
    <section className="on-dark relative isolate overflow-hidden bg-forest text-on-emerald">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest">
        <Image
          src="/images/footer_bg_image.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-90 mix-blend-multiply"
        />
      </div>
      <Container className="flex flex-col items-center gap-6 border-b border-on-emerald/20 py-12 sm:flex-row sm:gap-7 sm:py-20 lg:gap-8">
        <Image
          src="/images/footer-icon.svg"
          alt=""
          width={80}
          height={80}
          className="size-16 shrink-0 sm:size-20"
        />
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <p className="mb-2 text-base font-semibold">
            {tx(cta.eyebrow, locale)}
          </p>
          <h2 className="font-display text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            {tx(cta.title, locale)}
          </h2>
        </div>
        <Button asChild variant="gold" size="lg" className="shrink-0">
          <Link href={cta.href}>{tx(cta.buttonLabel, locale)}</Link>
        </Button>
      </Container>
    </section>
  );
}
