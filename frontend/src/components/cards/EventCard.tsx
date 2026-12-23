import { Link } from "@/i18n/navigation";
import type { EventStatus } from "@/types/content";
import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import Image from "next/image";

export interface EventCardProps {
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  href: string;
  status: EventStatus;
  statusLabel: string;
  schedule: string;
  time: string;
  location: string;
  locationLabel: string;
  readMore: string;
}

export function EventCard({
  title,
  excerpt,
  image,
  imageAlt,
  href,
  status,
  statusLabel,
  schedule,
  time,
  location,
  locationLabel,
  readMore,
}: EventCardProps) {
  const statusStyles: Record<EventStatus, string> = {
    ongoing: "bg-primary text-on-emerald",
    upcoming: "bg-accent text-accent-foreground",
    closed: "bg-secondary text-muted-foreground",
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-16/10 overflow-hidden bg-secondary">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-4 left-4 rounded-md px-3 py-1.5 text-sm font-bold ${statusStyles[status]}`}
        >
          {statusLabel}
        </span>
      </div>
      <div className="flex items-center gap-2 bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground">
        <CalendarDays aria-hidden className="size-4 shrink-0" />
        <span className="min-w-0">{schedule}</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <h3 className="text-xl leading-snug text-primary">
          <Link
            href={href}
            className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {title}
          </Link>
        </h3>
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <MapPin
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-gold-deep"
            />
            <span>
              <span className="font-semibold text-foreground">
                {locationLabel}:
              </span>{" "}
              {location}
            </span>
          </li>
          <li className="flex items-center gap-2">
            <Clock3 aria-hidden className="size-4 shrink-0 text-gold-deep" />
            {time}
          </li>
        </ul>
        <p className="flex-1 text-muted-foreground">{excerpt}</p>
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
