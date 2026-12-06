"use client";

import { Container } from "@/components/brand/Container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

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

export function Hero({
  backgroundImage,
  bottomDecoration,
  slides,
}: {
  backgroundImage: string;
  bottomDecoration: string;
  slides: HeroSlideView[];
}) {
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
    const timer = window.setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      INTERVAL,
    );
    return () => window.clearInterval(timer);
  }, [playing, hovering, reduced, slides.length]);

  if (!slides.length) return null;

  return (
    <>
      <section
        aria-label={t("carousel")}
        aria-roledescription="carousel"
        className="on-dark relative isolate min-h-screen supports-[min-height:100svh]:min-h-svh overflow-hidden bg-primary text-on-emerald"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocusCapture={() => setHovering(true)}
        onBlurCapture={() => setHovering(false)}
      >
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 z-0 object-cover mix-blend-multiply opacity-20"
        />
        <Container className="relative z-10 flex min-h-screen supports-[min-height:100svh]:min-h-svh flex-col justify-center pt-20 pb-14 lg:pt-34 lg:pb-16">
          <div className="grid flex-1 content-center">
            {slides.map((s, i) => {
              const Heading = i === 0 ? "h1" : "h2";
              return (
                <div
                  key={s.id}
                  inert={i !== active}
                  aria-hidden={i !== active}
                  aria-roledescription="slide"
                  className={cn(
                    "col-start-1 row-start-1 grid items-center gap-2 transition-opacity duration-700 sm:gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10",
                    i === active
                      ? "opacity-100"
                      : "pointer-events-none opacity-0",
                  )}
                >
                  <div className="order-2 mx-auto flex max-w-xl flex-col self-end gap-3 text-center sm:gap-5 lg:order-1 lg:mx-0 lg:gap-6">
                    <Heading className="display-caps text-3xl leading-tight text-on-emerald sm:text-4xl lg:text-[3.5rem] lg:leading-[1.14]">
                      {s.title}
                    </Heading>
                    <p className="max-w-2xl text-base text-on-emerald/90 sm:text-lg lg:text-xl">
                      {s.subtitle}
                    </p>
                    <Button
                      asChild
                      variant="gold"
                      size="lg"
                      className="mt-1 h-12 w-fit self-center pr-7 pl-3 text-base sm:h-14"
                    >
                      <Link href={s.ctaHref}>
                        <span className="grid size-9 place-items-center rounded-full border border-on-emerald sm:size-10">
                          <Play aria-hidden className="size-4 fill-current" />
                        </span>
                        {s.ctaLabel}
                      </Link>
                    </Button>
                    {slides.length > 1 ? (
                      <div className="mt-4 flex items-center justify-center gap-4">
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
                                <span
                                  className={cn(
                                    "h-0.5 w-full transition-colors",
                                    i === active
                                      ? "bg-accent"
                                      : "bg-on-emerald/70 group-hover:bg-on-emerald",
                                  )}
                                />
                              </button>
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => setPlaying((p) => !p)}
                          aria-label={playing ? t("pause") : t("play")}
                          className="hidden size-9 place-items-center rounded-full border border-on-emerald/50 hover:bg-on-emerald/10" // temporarily hidden until we have a better design for this button
                        >
                          {playing ? (
                            <Pause aria-hidden className="size-4" />
                          ) : (
                            <Play aria-hidden className="size-4" />
                          )}
                        </button>
                      </div>
                    ) : null}
                  </div>
                  <div className="relative order-1 mx-auto aspect-square w-[min(72vw,20rem)] sm:w-[min(46vw,23rem)] lg:order-2 lg:w-full lg:max-w-160">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 600px, (min-width: 640px) 400px, 72vw"
                      className="object-contain"
                      priority={i === 0}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
      <div aria-hidden="true" className="relative -mt-px w-full bg-background">
        <div className="relative mx-auto aspect-[5.4/1] w-full max-w-337.5">
          <Image
            src={bottomDecoration}
            alt=""
            fill
            sizes="(min-width: 1350px) 1350px, 100vw"
            className="object-contain"
          />
        </div>
      </div>
    </>
  );
}
