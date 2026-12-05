import Image from "next/image";
import { ArrowRight, User } from "lucide-react";
import { Link } from "@/i18n/navigation";

export interface PostCardProps {
  title: string;
  excerpt: string;
  image: string;
  href: string;
  category: string;
  author: string;
  day: string;
  month: string;
  readMore: string;
}

export function PostCard({ title, excerpt, image, href, category, author, day, month, readMore }: PostCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 400px, 90vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute top-4 left-4 flex flex-col items-center rounded-xl bg-accent px-3 py-2 text-accent-foreground">
          <span className="text-xl leading-none font-bold">{day}</span>
          <span className="text-xs font-bold">{month}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="font-bold text-gold-deep">{category}</span>
          <span className="flex items-center gap-1.5">
            <User aria-hidden className="size-4" />
            {author}
          </span>
        </p>
        <h3 className="text-xl leading-snug text-primary">
          <Link href={href} className="hover:underline">
            {title}
          </Link>
        </h3>
        <p className="flex-1 text-muted-foreground">{excerpt}</p>
        <Link href={href} className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
          {readMore}
          <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </article>
  );
}
