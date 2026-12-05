import { useId } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Star-shaped photo frame with a gold gradient border.
 * The outline is generated from SHAPE (4 large cardinal points + 4 small diagonal points,
 * corners softened). Tweak the numbers to match the template more closely.
 */
const SHAPE = { cardinal: 49, diagonal: 38, notch: 33 }; // radii in a 100 x 100 box
const CENTER = 50;

function buildPath(): string {
  const pts: [number, number][] = [];
  for (let i = 0; i < 16; i++) {
    const angle = (i * 22.5 - 90) * (Math.PI / 180);
    const r = i % 2 === 1 ? SHAPE.notch : i % 4 === 0 ? SHAPE.cardinal : SHAPE.diagonal;
    pts.push([CENTER + r * Math.cos(angle), CENTER + r * Math.sin(angle)]);
  }
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const n = pts.length;
  const start = mid(pts[n - 1], pts[0]);
  let d = `M${start[0].toFixed(2)} ${start[1].toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const next = mid(pts[i], pts[(i + 1) % n]);
    d += ` Q${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)} ${next[0].toFixed(2)} ${next[1].toFixed(2)}`;
  }
  return `${d} Z`;
}

const PATH = buildPath();

export function ArchFrame({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={cn("relative aspect-square w-full", className)}>
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" aria-hidden focusable="false">
        <defs>
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3c969" />
            <stop offset="0.5" stopColor="#db9e31" />
            <stop offset="1" stopColor="#8f6212" />
          </linearGradient>
          <clipPath id={`${id}-clip`} clipPathUnits="objectBoundingBox">
            <path d={PATH} transform="scale(0.01)" />
          </clipPath>
        </defs>
        <path d={PATH} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
      <div className="absolute inset-[2.2%]" style={{ clipPath: `url(#${id}-clip)` }}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 540px, 90vw" className="object-cover" priority={priority} />
      </div>
    </div>
  );
}
