"use client";

import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function VideoModal({ url, label, closeLabel }: { url: string; label: string; closeLabel: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={label}
          className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-accent-foreground shadow-[0_5px_0_0_var(--gold-deep)] transition hover:scale-105"
        >
          <Play aria-hidden className="size-8 fill-current" />
        </button>
      </DialogTrigger>
      <DialogContent closeLabel={closeLabel} className="sm:max-w-3xl">
        <DialogTitle className="sr-only">{label}</DialogTitle>
        <div className="aspect-video overflow-hidden rounded-lg">
          <iframe src={url} title={label} className="size-full" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        </div>
      </DialogContent>
    </Dialog>
  );
}
