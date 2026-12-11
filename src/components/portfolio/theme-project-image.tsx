import Image from "next/image";
import { cn } from "@/lib/utils";

interface ThemeProjectImageProps {
  darkSrc: string;
  lightSrc?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export default function ThemeProjectImage({
  darkSrc,
  lightSrc,
  alt,
  sizes,
  priority = false,
  className,
}: ThemeProjectImageProps) {
  if (lightSrc) {
    return (
      <>
        <Image
          src={darkSrc}
          alt={alt}
          width={1280}
          height={720}
          priority={priority}
          sizes={sizes}
          className={cn("hidden h-full w-full object-cover object-top dark:block", className)}
        />
        <Image
          src={lightSrc}
          alt={alt}
          width={1280}
          height={720}
          priority={priority}
          sizes={sizes}
          className={cn("block h-full w-full object-cover object-top dark:hidden", className)}
        />
      </>
    );
  }

  return (
    <Image
      src={darkSrc}
      alt={alt}
      width={1280}
      height={720}
      priority={priority}
      sizes={sizes}
      className={cn(
        "h-full w-full object-cover object-top filter-[invert(0.94)_hue-rotate(180deg)_saturate(1.15)_contrast(1.04)] dark:filter-none",
        className
      )}
    />
  );
}
