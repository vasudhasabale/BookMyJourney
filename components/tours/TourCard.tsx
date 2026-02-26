import Link from "next/link";
import { HiOutlineArrowRight, HiOutlineCalendar } from "react-icons/hi";
import DestinationImage from "@/components/destinations/DestinationImage";

type TourCardProps = {
  destination: string;
  title: string;
  duration: string;
  dates?: string;
  description: string;
  href?: string;
  buttonText?: string;
};

export default function TourCard({
  destination,
  title,
  duration,
  dates,
  description,
  href = "/booking",
  buttonText = "Book",
}: TourCardProps) {
  return (
    <article className="group border border-ink/10 bg-paper overflow-hidden">
      <div className="relative">
        <DestinationImage destinationName={destination} aspectRatio="wide" />
      </div>
      <div className="p-5">
        <p className="text-xs font-medium text-mute uppercase tracking-wider">
          {destination}
        </p>
        <h3 className="font-display text-lg font-semibold text-ink mt-1">
          {title}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-mute">
          <span className="flex items-center gap-1">
            <HiOutlineCalendar className="h-3.5 w-3.5" />
            {duration}
          </span>
          {dates && <span>{dates}</span>}
        </div>
        <p className="mt-3 text-sm text-mute leading-relaxed">
          {description}
        </p>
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
