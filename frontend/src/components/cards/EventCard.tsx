import Image from "next/image";
import { Clock, MapPin } from "lucide-react";

export interface EventCardProps {
  title: string;
  excerpt: string;
  image: string;
  day: string;
  month: string;
  time: string;
  location: string;
}

export function EventCard({ title, excerpt, image, day, month, time, location }: EventCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 400px, 90vw" className="object-cover" />
        <div className="absolute top-4 left-4 flex flex-col items-center rounded-xl bg-accent px-3 py-2 text-accent-foreground">
          <span className="text-xl leading-none font-bold">{day}</span>
          <span className="text-xs font-bold">{month}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl leading-snug text-primary">{title}</h3>
        <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <Clock aria-hidden className="size-4 text-gold-deep" />
            {time}
          </li>
          <li className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4 text-gold-deep" />
            {location}
          </li>
        </ul>
        <p className="text-muted-foreground">{excerpt}</p>
      </div>
    </article>
  );
}
