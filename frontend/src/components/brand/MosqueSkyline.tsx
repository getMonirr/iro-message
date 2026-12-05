import { cn } from "@/lib/utils";

function Dome({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} 500) scale(${scale}) translate(-120 -500)`}>
      <rect x="20" y="360" width="200" height="140" />
      <path d="M10 360 C10 260 70 200 120 140 C170 200 230 260 230 360 Z" />
      <rect x="118" y="90" width="4" height="52" />
      <path d="M120 58 a14 14 0 1 0 9 25 a11 11 0 1 1 -9 -25z" />
    </g>
  );
}

function Minaret({ x, height = 380 }: { x: number; height?: number }) {
  const top = 500 - height;
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="-16" y={top + 60} width="32" height={height - 60} />
      <rect x="-26" y={top + 120} width="52" height="10" />
      <path d={`M-20 ${top + 60} L0 ${top} L20 ${top + 60} Z`} />
      <rect x="-1.5" y={top - 28} width="3" height="30" />
      <circle cx="0" cy={top - 34} r="6" />
    </g>
  );
}

/** Original mosque skyline silhouette. Color it with `text-*` (it uses currentColor). */
export function MosqueSkyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 500"
      preserveAspectRatio="xMidYMax slice"
      fill="currentColor"
      aria-hidden
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <Minaret x={70} height={330} />
      <Dome x={300} scale={1.1} />
      <Minaret x={520} height={400} />
      <Dome x={800} scale={1.5} />
      <Minaret x={1080} height={400} />
      <Dome x={1300} scale={1.1} />
      <Minaret x={1530} height={330} />
      <rect x="0" y="470" width="1600" height="30" />
    </svg>
  );
}
