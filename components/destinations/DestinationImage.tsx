import Image from "next/image";
import { getLocationImagePath } from "@/lib/locationImages";
import ImagePlaceholder from "./ImagePlaceholder";

type DestinationImageProps = {
  destinationName: string;
  aspectRatio?: "video" | "square" | "wide";
  fill?: boolean;
  className?: string;
  priority?: boolean;
};

const aspectClasses = {
  video: "aspect-video",
  square: "aspect-square",
  wide: "aspect-[16/10]",
};

export default function DestinationImage({
  destinationName,
  aspectRatio = "wide",
  fill = false,
  className = "",
  priority = false,
}: DestinationImageProps) {
  const src = getLocationImagePath(destinationName);

  if (!src) {
    return (
      <ImagePlaceholder
        aspectRatio={aspectRatio}
        label={destinationName}
        fill={fill}
        className={className}
      />
    );
  }

  const aspectClass = fill ? "" : aspectClasses[aspectRatio];
  const wrapperClass = fill ? `absolute inset-0 ${className}` : `${aspectClass} w-full relative overflow-hidden bg-paper-dark ${className}`;
  return (
    <div className={wrapperClass}>
      <Image
        src={src}
        alt={destinationName}
        fill
        sizes={fill ? "100vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
        className="object-cover"
        priority={priority}
      />
    </div>
  );
}
