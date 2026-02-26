type ImagePlaceholderProps = {
  aspectRatio?: "video" | "square" | "wide";
  label?: string;
  className?: string;
  fill?: boolean;
};

const aspectClasses = {
  video: "aspect-video",
  square: "aspect-square",
  wide: "aspect-[16/10]",
};

export default function ImagePlaceholder({
  aspectRatio = "video",
  label = "Photo",
  className = "",
  fill = false,
}: ImagePlaceholderProps) {
  const aspectClass = fill ? "" : aspectClasses[aspectRatio];
  return (
    <div
      className={`${aspectClass} w-full bg-paper-dark border border-ink/10 flex items-center justify-center text-mute text-sm ${className}`}
      aria-hidden
    >
      <span className="opacity-70">{label}</span>
    </div>
  );
}
