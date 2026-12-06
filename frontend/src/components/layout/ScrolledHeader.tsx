"use client";

import { Container } from "@/components/brand/Container";
import { LogoBadge } from "@/components/brand/LogoBadge";
import { SocialIcon, socialLabels } from "@/components/icons/social";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types/content";
import { useEffect, useState } from "react";
import { MainNav, type NavView } from "./MainNav";

export function ScrolledHeader({
  logo,
  logoAlt,
  items,
  social,
  labels,
  donationLabel,
}: {
  logo: string;
  logoAlt: string;
  items: NavView[];
  social: SocialLink[];
  labels: { menu: string; close: string; primary: string };
  donationLabel: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mobileHeader = window.matchMedia("(max-width: 1023px)");
    const updateVisibility = () =>
      setVisible(mobileHeader.matches || window.scrollY > 220);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-background text-foreground shadow-sm transition-transform duration-300",
        visible ? "translate-y-0" : "-translate-y-full top-[-100px]",
      )}
    >
      <Container className="relative flex h-[82.83px] items-center justify-between">
        <LogoBadge
          src={logo}
          alt={logoAlt}
          className="absolute top-0 left-5 z-10 h-[132.82px] w-32 lg:left-8"
        />
        <ul className="absolute left-[calc(50%+2.75rem)] hidden -translate-x-1/2 items-center gap-2 min-[421px]:flex lg:hidden">
          {social.map((item) => (
            <li key={item.platform}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={socialLabels[item.platform]}
                className="grid size-6 place-items-center text-base font-bold text-foreground hover:text-primary"
              >
                <SocialIcon platform={item.platform} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto">
          <MainNav
            items={items}
            labels={labels}
            tone="light"
            donationLabel={donationLabel}
          />
        </div>
      </Container>
    </div>
  );
}
