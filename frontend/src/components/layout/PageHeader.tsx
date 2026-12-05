import { ChevronRight } from "lucide-react";
import { Container } from "@/components/brand/Container";
import { GeometricPattern } from "@/components/brand/GeometricPattern";
import { MosqueSkyline } from "@/components/brand/MosqueSkyline";
import { Link } from "@/i18n/navigation";

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-primary pt-40 pb-16 text-on-emerald lg:pt-52 lg:pb-24">
      <GeometricPattern className="-z-10 text-on-emerald opacity-[0.06]" />
      <MosqueSkyline className="absolute inset-x-0 bottom-0 -z-10 h-full w-full text-emerald-deep" />
      <Container className="text-center">
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-5">
          <ol className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
            {crumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                {i > 0 ? <ChevronRight aria-hidden className="size-4 text-accent rtl:rotate-180" /> : null}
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
