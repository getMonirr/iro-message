import Image from "next/image";
import { SocialIcon, socialLabels } from "@/components/icons/social";
import type { SocialLink } from "@/types/content";

export interface PersonCardProps {
  name: string;
  role: string;
  photo: string;
  social: SocialLink[];
}

export function PersonCard({ name, role, photo, social }: PersonCardProps) {
  return (
    <article className="flex flex-col items-center gap-4 text-center">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl border-4 border-accent bg-secondary">
        <Image src={photo} alt={name} fill sizes="(min-width: 1024px) 300px, 60vw" className="object-cover" />
      </div>
      <div>
        <h3 className="text-xl text-primary">{name}</h3>
        <p className="text-muted-foreground">{role}</p>
      </div>
      {social.length ? (
        <ul className="flex gap-2">
          {social.map((s) => (
            <li key={s.platform}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} – ${socialLabels[s.platform]}`}
                className="grid size-9 place-items-center rounded-full bg-secondary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <SocialIcon platform={s.platform} className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
