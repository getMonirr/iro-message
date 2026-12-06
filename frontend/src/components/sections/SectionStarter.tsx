import { Container } from "@/components/brand/Container";
import { tx } from "@/lib/localize";
import type { Locale, SectionStarterData } from "@/types/content";
import Image from "next/image";

export function SectionStarter({
  id,
  data,
  locale,
}: {
  id: string;
  data: SectionStarterData;
  locale: Locale;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="bg-background pt-12 pb-8 md:pt-16 md:pb-10"
    >
      <Container className="flex flex-col items-center text-center">
        <Image
          src={data.icon}
          alt=""
          aria-hidden="true"
          width={56}
          height={56}
          className="size-14 object-contain"
        />
        <p className="display-caps mt-4 font-display text-xl font-normal leading-relaxed text-primary">
          {tx(data.eyebrow, locale)}
        </p>
        <h2
          id={`${id}-title`}
          className="display-caps mt-3 max-w-6xl text-[2rem] leading-tight text-primary md:text-[3.4375rem]"
        >
          {tx(data.title, locale)}
        </h2>
      </Container>
    </section>
  );
}
