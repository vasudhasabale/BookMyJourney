import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="border-b border-ink/8 bg-paper">
      <div className="mx-auto w-full max-w-7xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:px-12">
        <div className="max-w-4xl">
          <p className="font-display text-sm italic text-mute sm:text-base">
            Travel with intention
          </p>
          <h1 className="mt-3 font-display text-display-lg font-semibold text-ink sm:text-5xl">
            Journeys that feel like yours
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-mute sm:text-lg">
            We design trips around what you care about—not templates. From quiet escapes to real adventures, we handle the details so you can just go.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/destinations"
              className="inline-block border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink no-underline transition hover:bg-ink hover:text-paper"
            >
              See destinations
            </Link>
            <Link
              href="/booking"
              className="inline-block px-5 py-2.5 text-sm font-semibold text-accent no-underline transition hover:text-accent-hover"
            >
              Book a trip →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
