import Link from "next/link";
import FeaturedDestination from "@/components/destinations/FeaturedDestination";
import DestinationCard from "@/components/destinations/DestinationCard";

export default function DestinationsPage() {
  return (
    <div className="min-h-[60vh] bg-navy/5">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="max-w-2xl accent-border-left mb-14">
          <h1 className="font-display text-display-md font-semibold text-ink">
            Where we go
          </h1>
          <p className="mt-3 text-mute leading-relaxed">
            A few places we know well. Small groups, local guides, no cookie-cutter itineraries.
          </p>
        </div>

        <FeaturedDestination
          title="Rajasthan"
          description="Desert, forts, and villages. We run 8–10 day trips with stays in heritage properties and time in the Thar. Best Oct–Mar."
          buttonText="See Rajasthan tours"
          href="/tours"
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <DestinationCard
            title="Kerala"
            description="Backwaters, hills, and coast. Week-long trips or add-on to South India."
            buttonText="View trips"
            href="/tours"
          />
          <DestinationCard
            title="Himachal"
            description="Dharamshala, Spiti, and treks. 7–14 days depending on how far you want to go."
            buttonText="See options"
            href="/tours"
          />
          <DestinationCard
            title="Goa"
            description="Beaches and hinterland. We do 4–5 day add-ons, not just party packages."
            buttonText="Ask us"
            href="/contact"
          />
          <DestinationCard
            title="Ladakh"
            description="Leh, Nubra, Pangong. High-altitude, Jun–Sep. Small groups only."
            buttonText="Tours & dates"
            href="/tours"
          />
          <DestinationCard
            title="Sikkim"
            description="Gangtok, North Sikkim, and Dzongu. 6–8 days, permits arranged."
            buttonText="Details"
            href="/tours"
          />
          <DestinationCard
            title="Andamans"
            description="Port Blair, Havelock, Neil. Island-hopping, 5–7 days."
            buttonText="Check itineraries"
            href="/tours"
            variant="compact"
          />
        </div>

        <p className="mt-14 text-sm text-mute max-w-xl">
          Don’t see a place? <Link href="/contact" className="text-accent no-underline hover:text-accent-hover">Tell us where you want to go</Link> and we’ll put something together.
        </p>
      </div>
    </div>
  );
}
