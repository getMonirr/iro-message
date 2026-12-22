import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export interface ProgramCardProps {
  title: string;
  excerpt: string;
  description?: string;
  image: string;
  imageAlt?: string;
  href: string;
  readMore: string;
  status?: string;
}

export function ProgramCard({
  title,
  excerpt,
  description,
  image,
  imageAlt = "",
  href,
  readMore,
  status,
}: ProgramCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 320px, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="min-w-0 flex-1 text-xl text-primary">{title}</h3>
          {status ? (
            <span className="shrink-0 rounded-md bg-secondary px-2.5 py-1 text-sm text-foreground">
              {status}
            </span>
          ) : null}
        </div>
        <p className="flex-1 text-muted-foreground">{excerpt}</p>
        {description ? (
          <p className="text-muted-foreground">{description}</p>
        ) : null}
        <Link
          href={href}
          aria-label={`${readMore}: ${title}`}
          className="inline-flex min-h-6 items-center gap-2 font-bold text-primary hover:underline"
        >
          {readMore}
          <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </article>
  );
}
