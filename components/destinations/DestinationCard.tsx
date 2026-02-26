import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";
import DestinationImage from "./DestinationImage";

type DestinationCardProps = {
  title: string;
  description: string;
  href?: string;
  buttonText: string;
  variant?: "default" | "compact";
};

export default function DestinationCard({
  title,
  description,
  href = "#",
  buttonText,
  variant = "default",
}: DestinationCardProps) {
  return (
    <article className="group border border-ink/10 bg-paper overflow-hidden">
      <div className="relative">
        <DestinationImage
          destinationName={title}
          aspectRatio={variant === "compact" ? "square" : "wide"}
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1.5 text-sm text-mute leading-relaxed">{description}</p>
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent no-underline transition hover:text-accent-hover group-hover:gap-2"
        >
          {buttonText}
          <HiOutlineArrowRight className="h-4 w-4 shrink-0" />
        </Link>
      </div>
    </article>
  );
}
