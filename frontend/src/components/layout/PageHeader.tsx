import { Container } from "@/components/brand/Container";
import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({
  title,
  crumbs,
}: {
  title: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-primary pt-40 pb-16 text-on-emerald lg:pt-52 lg:pb-24">
      <Image
        src="/images/tq-feat-img2-2.jpg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/80" />
      <Container className="relative z-10 text-center">
        <Image
          src="/images/section_start_shape.webp"
          alt=""
          width={80}
          height={80}
          className="mx-auto mb-4 size-16 object-contain sm:size-20"
        />
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-5">
          <ol className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
            {crumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                {i > 0 ? (
                  <ChevronRight
                    aria-hidden
                    className="size-4 text-accent rtl:rotate-180"
                  />
                ) : null}
                {c.href ? (
                  <Link href={c.href} className="hover:text-accent">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-accent">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}
