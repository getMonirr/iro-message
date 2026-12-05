import { Container } from "@/components/brand/Container";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { tx } from "@/lib/localize";
import type { Locale, RichTextData } from "@/types/content";

export function RichText({ data, locale }: { data: RichTextData; locale: Locale }) {
  const paragraphs = tx(data.body, locale).split(/\n{2,}/);
  return (
    <section className="section-y bg-background">
      <Container className="flex flex-col gap-8">
        {data.title ? <SectionHeading title={tx(data.title, locale)} /> : null}
        <div className="mx-auto flex max-w-3xl flex-col gap-4 text-lg">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Container>
    </section>
  );
}
