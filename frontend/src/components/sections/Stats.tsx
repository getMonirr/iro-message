import { Container } from "@/components/brand/Container";
import { GeometricPattern } from "@/components/brand/GeometricPattern";
import { tx } from "@/lib/localize";
import type { Locale, StatsData } from "@/types/content";

export function Stats({ data, locale }: { data: StatsData; locale: Locale }) {
  const nf = new Intl.NumberFormat(locale === "bn" ? "bn-BD" : "en-US");
  return (
    <section className="on-dark relative isolate overflow-hidden bg-primary py-14 text-on-emerald">
      <GeometricPattern className="-z-10 text-on-emerald opacity-[0.06]" />
      <Container>
        <dl className="grid gap-8 text-center sm:grid-cols-3 sm:divide-x sm:divide-on-emerald/20 rtl:sm:divide-x-reverse">
          {data.items.map((s) => (
            <div key={s.id} className="flex flex-col gap-1 px-4">
              <dt className="order-2 text-lg text-on-emerald/85">{tx(s.label, locale)}</dt>
              <dd className="order-1 font-display text-5xl font-bold text-accent">
                {nf.format(s.value)}
                {s.suffix ?? ""}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
