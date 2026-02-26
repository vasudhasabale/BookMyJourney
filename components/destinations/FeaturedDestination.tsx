import Link from "next/link";
import DestinationImage from "./DestinationImage";

type FeaturedDestinationProps = {
  title: string;
  description: string;
  buttonText: string;
  href?: string;
};

export default function FeaturedDestination({
  title,
  description,
  buttonText,
  href = "/tours",
}: FeaturedDestinationProps) {
  return (
    <section className="border border-ink/10 bg-paper">
      <div className="grid lg:grid-cols-5 lg:gap-0">
        <div className="lg:col-span-3 relative h-[280px] sm:h-[320px] lg:min-h-[320px]">
          <DestinationImage
            destinationName={title}
            fill
            priority
          />
        </div>
        <div className="p-6 lg:col-span-2 lg:flex lg:flex-col lg:justify-center lg:p-10">
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            {title}
          </h2>
          <p className="mt-3 text-mute leading-relaxed">
            {description}
          </p>
          <Link
            href={href}
            className="mt-6 inline-block border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink no-underline transition hover:bg-ink hover:text-paper"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
