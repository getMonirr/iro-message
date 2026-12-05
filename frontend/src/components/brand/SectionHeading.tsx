import { cn } from "@/lib/utils";

function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <rect x="5" y="5" width="14" height="14" />
      <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", align === "center" ? "mx-auto items-center text-center" : "items-start text-left", className)}>
      {eyebrow ? (
        <p className={cn("flex items-center gap-2 text-base font-bold", dark ? "text-accent" : "text-gold-deep")}>
          <StarMark />
          {eyebrow}
        </p>
      ) : null}
      <Tag className={cn("text-3xl leading-tight sm:text-4xl", dark ? "text-on-emerald" : "text-primary")}>{title}</Tag>
      {intro ? <p className={cn("text-lg", dark ? "text-on-emerald/85" : "text-muted-foreground")}>{intro}</p> : null}
    </div>
  );
}
