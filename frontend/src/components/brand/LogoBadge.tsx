import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** Gold tab hanging from the top edge with a scalloped point (original shape, not the theme's asset). */
export function LogoBadge({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={alt}
      className={cn(
        "flex aspect-[0.9] w-28 items-start justify-center bg-accent pt-5 sm:w-36 lg:w-52 lg:pt-9",
        "[clip-path:polygon(0_0,100%_0,100%_76%,88%_82%,64%_91%,50%_100%,36%_91%,12%_82%,0_76%)]",
        className,
      )}
    >
      <Image src={src} alt="" width={160} height={120} className="h-auto w-3/5" priority />
    </Link>
  );
}
