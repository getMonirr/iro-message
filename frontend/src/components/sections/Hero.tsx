"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { ArchFrame } from "@/components/brand/ArchFrame";
import { Container } from "@/components/brand/Container";
import { MosqueSkyline } from "@/components/brand/MosqueSkyline";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface HeroSlideView {
  id: string;
  image: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

const INTERVAL = 6000;

export function Hero({ slides }: { slides: HeroSlideView[] }) {
  const t = useTranslations("Hero");
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || hovering || reduced || slides.length < 2) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearInterval(timer);
  }, [playing, hovering, reduced, slides.length]);

  if (!slides.length) return null;

  return (
    <section
      className="on-dark relative isolate overflow-hidden bg-primary text-on-emerald"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={() => setHovering(false)}
    >
      <MosqueSkyline className="absolute inset-0 -z-10 h-full w-full text-emerald-deep" />
      <Container className="pt-36 pb-14 lg:pt-52 lg:pb-20">
        <div className="grid">
          {slides.map((s, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.id}
                inert={i !== active}
                aria-hidden={i !== active}
                className={cn(
                  "col-start-1 row-start-1 grid items-center gap-10 transition-opacity duration-700 lg:grid-cols-[1.05fr_0.95fr]",
                  i === active ? "opacity-100" : "pointer-events-none opacity-0",
                )}
              >
                <div className="flex max-w-xl flex-col items-start gap-6">
                  <Heading className="display-caps text-4xl leading-[1.15] text-on-emerald sm:text-5xl lg:text-[3.5rem]">{s.title}</Heading>
                  <p className="text-lg text-on-emerald/90 sm:text-xl">{s.subtitle}</p>
                  <Button asChild variant="gold" size="lg" className="mt-2 h-14 pr-8 pl-3">
                    <Link href={s.ctaHref}>
                      <span className="grid size-10 place-items-center rounded-full bg-white text-accent-foreground">
                        <ArrowRight aria-hidden className="size-5 rtl:rotate-180" />
                      </span>
                      {s.ctaLabel}
                    </Link>
                  </Button>
                </div>
                <ArchFrame src={s.image} alt={s.imageAlt} priority={i === 0} className="mx-auto max-w-[34rem]" />
              </div>
            );
          })}
        </div>

        {slides.length > 1 ? (
          <div className="mt-10 flex items-center gap-4">
            <ul className="flex items-center gap-3">
              {slides.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-label={t("goTo", { n: i + 1 })}
                    aria-current={i === active ? "true" : undefined}
                    onClick={() => setActive(i)}
                    className="group flex h-6 w-12 items-center"
                  >
                    <span className={cn("h-0.5 w-full transition-colors", i === active ? "bg-accent" : "bg-on-emerald/70 group-hover:bg-on-emerald")} />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? t("pause") : t("play")}
              className="grid size-9 place-items-center rounded-full border border-on-emerald/50 hover:bg-on-emerald/10"
            >
              {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
            </button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
