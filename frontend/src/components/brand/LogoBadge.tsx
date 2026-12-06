import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";

/** Gold tab hanging from the top edge with a scalloped point (original shape, not the theme's asset). */
export function LogoBadge({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={alt}
      className={cn("relative block aspect-[0.9636] w-28", className)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-accent"
        style={{
          maskImage: "url('/images/Header_logo_container.svg')",
          WebkitMaskImage: "url('/images/Header_logo_container.svg')",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
      />
      <Image
        src={src}
        alt=""
        width={160}
        height={120}
        className="absolute top-[15%] left-1/2 w-[58%] -translate-x-1/2 object-contain"
        priority
      />
    </Link>
  );
}
