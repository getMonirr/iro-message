"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

export interface NavView {
  id: string;
  label: string;
  href: string;
  children?: { id: string; label: string; href: string }[];
}

export function MainNav({
  items,
  labels,
}: {
  items: NavView[];
  labels: { menu: string; close: string; primary: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
      <nav aria-label={labels.primary} className="hidden lg:block">
        <ul className="flex items-center gap-9">
          {items.map((item) => (
            <li key={item.id} className="group relative">
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1 py-6 text-base font-bold transition-colors hover:text-accent",
                  isActive(item.href) && "text-accent",
                )}
              >
                {item.label}
                {item.children ? <ChevronDown aria-hidden className="size-3.5" /> : null}
              </Link>
              {item.children ? (
                <ul className="invisible absolute top-[calc(100%-0.5rem)] left-0 z-50 min-w-56 translate-y-2 rounded-xl bg-white p-2 text-foreground opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <Link href={child.href} className="block rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-secondary hover:text-primary">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="grid size-11 place-items-center rounded-full border border-on-emerald/40 lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <Menu aria-hidden className="size-5" />
        <span className="sr-only">{labels.menu}</span>
      </button>

      {open ? (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={labels.primary} className="on-dark fixed inset-0 z-50 overflow-y-auto bg-forest p-6 text-on-emerald lg:hidden">
          <div className="mb-6 flex items-center justify-between">
            <LanguageSwitcher />
            <button type="button" className="grid size-11 place-items-center rounded-full border border-on-emerald/40" onClick={() => setOpen(false)}>
              <X aria-hidden className="size-5" />
              <span className="sr-only">{labels.close}</span>
            </button>
          </div>
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.id}>
                <Link href={item.href} onClick={() => setOpen(false)} className={cn("block rounded-lg px-3 py-3 text-xl font-bold", isActive(item.href) && "text-accent")}>
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className="mb-2 ml-4 border-l border-on-emerald/25 pl-3">
                    {item.children.map((child) => (
                      <li key={child.id}>
                        <Link href={child.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-base text-on-emerald/85">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}
