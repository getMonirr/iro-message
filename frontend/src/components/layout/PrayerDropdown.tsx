"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PrayerView {
  id: string;
  name: string;
  begins: string;
  iqamah: string;
}

export function PrayerDropdown({
  label,
  beginsLabel,
  iqamahLabel,
  items,
}: {
  label: string;
  beginsLabel: string;
  iqamahLabel: string;
  items: PrayerView[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="prayer-panel"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-3 rounded-full bg-accent py-2.5 pr-5 pl-3 text-base font-bold text-accent-foreground shadow-[0_5px_0_0_var(--gold-deep)] transition hover:translate-y-px hover:shadow-[0_4px_0_0_var(--gold-deep)]"
      >
        <span className="grid size-9 place-items-center rounded-full border-2 border-accent-foreground/70">
          <Clock aria-hidden className="size-5" />
        </span>
        {label}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open ? (
        <div id="prayer-panel" className="absolute right-0 z-50 mt-4 w-80 rounded-2xl bg-white p-4 text-foreground shadow-xl">
          <div className="mb-2 grid grid-cols-[1fr_auto_auto] gap-x-4 text-xs font-bold text-muted-foreground">
            <span />
            <span className="w-20 text-right">{beginsLabel}</span>
            <span className="w-20 text-right">{iqamahLabel}</span>
          </div>
          <ul className="divide-y">
            {items.map((p) => (
              <li key={p.id} className="grid grid-cols-[1fr_auto_auto] gap-x-4 py-2 text-sm">
                <span className="font-bold text-primary">{p.name}</span>
                <span className="w-20 text-right">{p.begins}</span>
                <span className="w-20 text-right">{p.iqamah}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
