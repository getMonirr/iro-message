import { useId } from "react";
import { cn } from "@/lib/utils";

/** Faint 8-point star lattice. Color with `text-*`; control strength with opacity. */
export function GeometricPattern({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={cn("pointer-events-none absolute inset-0 size-full", className)} aria-hidden focusable="false">
      <defs>
        <pattern id={id} width="64" height="64" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="12" y="12" width="40" height="40" />
            <rect x="12" y="12" width="40" height="40" transform="rotate(45 32 32)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
