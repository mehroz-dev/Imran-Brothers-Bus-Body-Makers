import Image from "next/image";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import type { GalleryImage } from "@/components/ProductGallery";
import { cn } from "@/lib/cn";

/** Top of a listing card: the first photo, or the placeholder without one. */
export function CardMedia({
  image,
  className,
}: {
  image?: GalleryImage;
  className: string;
}) {
  if (!image) {
    return (
      <MediaPlaceholder
        className={cn("rounded-none border-0 border-b", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden border-b border-white/10",
        className,
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
