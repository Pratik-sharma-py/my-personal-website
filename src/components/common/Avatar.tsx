import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Avatar({
  initials,
  src,
  large = false,
  className,
}: {
  initials: string;
  src?: string;
  large?: boolean;
  className?: string;
}) {
  const sizeClasses = large
    ? "h-16 w-16 text-lg sm:h-20 sm:w-20 sm:text-xl"
    : "h-9 w-9 text-xs";

  if (src) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full ring-1 ring-border",
          sizeClasses,
          className
        )}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={large ? "80px" : "36px"}
          className="object-cover"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-ink ring-1 ring-border",
        sizeClasses,
        className
      )}
    >
      {initials}
    </div>
  );
}
