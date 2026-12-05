import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export interface ProgramCardProps {
  title: string;
  excerpt: string;
  image: string;
  href: string;
  readMore: string;
}

export function ProgramCard({ title, excerpt, image, href, readMore }: ProgramCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 320px, 90vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl text-primary">{title}</h3>
        <p className="flex-1 text-muted-foreground">{excerpt}</p>
        <Link href={href} className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
          {readMore}
          <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </article>
  );
}
