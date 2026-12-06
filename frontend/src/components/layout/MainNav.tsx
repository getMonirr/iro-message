"use client";

import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronDown, HandHeart, Menu, X } from "lucide-react";
import { useId, useState } from "react";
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
  tone = "dark",
  showDesktopMenuButton = false,
  donationLabel,
}: {
  items: NavView[];
  labels: { menu: string; close: string; primary: string };
  tone?: "dark" | "light";
  showDesktopMenuButton?: boolean;
  donationLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const pathname = usePathname();
  const menuId = useId();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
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
                {item.children ? (
                  <ChevronDown aria-hidden className="size-3.5" />
                ) : null}
              </Link>
              {item.children ? (
                <ul className="invisible absolute top-[calc(100%-0.5rem)] left-0 z-50 min-w-56 translate-y-2 rounded-xl bg-white p-2 text-foreground opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <Link
                        href={child.href}
                        className="block rounded-lg px-4 py-3 text-base font-bold hover:bg-secondary hover:text-primary"
                      >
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

      {showDesktopMenuButton ? (
        <div className="hidden shrink-0 items-center gap-6 lg:flex">
          <DialogPrimitive.Trigger asChild>
            <button
              type="button"
              aria-controls={menuId}
              className="grid size-10 place-items-center rounded-md border border-on-emerald text-on-emerald transition-colors hover:bg-on-emerald/10"
            >
              <Menu aria-hidden className="size-6" />
              <span className="sr-only">{labels.menu}</span>
            </button>
          </DialogPrimitive.Trigger>
          <Button
            asChild
            variant="gold"
            className="relative h-14 min-w-52 justify-center px-5.5 py-4 pl-15 text-base"
          >
            <Link href="/contact">
              <HandHeart aria-hidden className="absolute left-8 size-8" />
              <span className="w-full text-center">{donationLabel}</span>
            </Link>
          </Button>
        </div>
      ) : null}

      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          aria-controls={menuId}
          className={cn(
            "grid size-10 place-items-center rounded-md border border-accent text-accent transition-colors hover:bg-accent/10 lg:hidden",
            tone === "dark" &&
              "border-on-emerald text-on-emerald hover:bg-on-emerald/10",
          )}
        >
          <Menu aria-hidden className="size-6" />
          <span className="sr-only">{labels.menu}</span>
        </button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-55 bg-foreground/50 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <DialogPrimitive.Content
          id={menuId}
          className="on-dark fixed inset-y-0 left-0 z-60 h-dvh w-[min(88vw,24rem)] max-w-none translate-x-0 translate-y-0 overflow-y-auto rounded-none border-0 bg-forest p-6 text-on-emerald shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-left data-[state=open]:duration-300"
        >
          <DialogPrimitive.Title className="sr-only">
            {labels.primary}
          </DialogPrimitive.Title>
          <div className="mb-6 flex items-center justify-between">
            <LanguageSwitcher dropUp={false} />
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-md border border-on-emerald/40 text-on-emerald"
              >
                <X aria-hidden className="size-5" />
                <span className="sr-only">{labels.close}</span>
              </button>
            </DialogPrimitive.Close>
          </div>
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const isExpanded = expandedItem === item.id;
              const childrenId = `${menuId}-${item.id}`;
              return (
                <li key={item.id}>
                  <div className="flex items-center gap-2">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "min-h-11 flex-1 rounded-lg px-3 py-2 text-base font-bold",
                        isActive(item.href) && "text-accent",
                      )}
                    >
                      {item.label}
                    </Link>
                    {item.children ? (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={childrenId}
                        aria-label={item.label}
                        onClick={() =>
                          setExpandedItem((current) =>
                            current === item.id ? null : item.id,
                          )
                        }
                        className="grid size-10 shrink-0 place-items-center rounded-md hover:bg-on-emerald/10"
                      >
                        <ChevronDown
                          aria-hidden
                          className={cn(
                            "size-5 transition-transform",
                            isExpanded && "rotate-180",
                          )}
                        />
                      </button>
                    ) : null}
                  </div>
                  {item.children ? (
                    <ul
                      id={childrenId}
                      hidden={!isExpanded}
                      className="mb-2 ml-4 border-l border-on-emerald/25 pl-3"
                    >
                      {item.children.map((child) => (
                        <li key={child.id}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="block min-h-11 rounded-lg px-3 py-2 text-base text-on-emerald/90"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <Button asChild variant="gold" className="mt-8 min-h-12 w-full">
            <Link href="/contact" onClick={() => setOpen(false)}>
              <HandHeart aria-hidden className="size-5" />
              {donationLabel}
            </Link>
          </Button>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
