import TourCard from "@/components/tours/TourCard";

const currentTours = [
  {
    destination: "Rajasthan",
    title: "Desert & Forts",
    duration: "8 days",
    dates: "Oct–Nov 2025",
    description: "Jaipur, Jodhpur, Jaisalmer and a night in the Thar. Heritage stays, small group.",
    href: "/booking",
    buttonText: "Book",
  },
  {
    destination: "Kerala",
    title: "Backwaters & Hills",
    duration: "7 days",
    dates: "Dec 2025",
    description: "Houseboat, Munnar tea country, and coast. Relaxed pace.",
    href: "/booking",
    buttonText: "Book",
  },
  {
    destination: "Goa",
    title: "Beaches & Hinterland",
    duration: "5 days",
    dates: "Nov 2025 – Feb 2026",
    description: "North Goa base with day trips to spice farms and quiet beaches. Add-on to any South India trip.",
    href: "/booking",
    buttonText: "Enquire",
  },
  {
    destination: "Himachal",
    title: "Dharamshala & Bir",
    duration: "6 days",
    dates: "Oct–Nov 2025",
    description: "McLeod Ganj, Bir paragliding, and a night in the valley. Good for a short break.",
    href: "/booking",
    buttonText: "Book",
  },
];

const upcomingTours = [
  {
    destination: "Ladakh",
    title: "Leh, Nubra & Pangong",
    duration: "9 days",
    dates: "Jun–Sep 2026",
    description: "High-altitude circuit. Opens for booking in Jan. Small groups only.",
    href: "/contact",
    buttonText: "Get notified",
  },
  {
    destination: "Sikkim",
    title: "Gangtok & North Sikkim",
    duration: "7 days",
    dates: "Mar–May 2026",
    description: "Permits arranged. Dzongu and Tsomgo. We’ll open dates by Dec.",
    href: "/contact",
    buttonText: "Get notified",
  },
  {
    destination: "Andamans",
    title: "Island Hopping",
    duration: "6 days",
    dates: "Feb–Apr 2026",
    description: "Port Blair, Havelock, Neil. Snorkelling and beach time.",
    href: "/contact",
    buttonText: "Get notified",
  },
];

export default function ToursPage() {
  return (
    <div className="min-h-[60vh] bg-navy/5">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="max-w-2xl accent-border-left mb-14">
          <h1 className="font-display text-display-md font-semibold text-ink">
            Tours
          </h1>
          <p className="mt-3 text-mute leading-relaxed">
            Fixed dates you can join, or ask us to run a private group. Same destinations we know from the ground up.
          </p>
        </div>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink mb-2">
            Current available tours
          </h2>
          <p className="text-sm text-mute mb-8">
            Open for booking. Pick a date and reserve your spot.
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {currentTours.map((tour) => (
              <TourCard key={`${tour.destination}-${tour.title}`} {...tour} />
            ))}
          </div>
        </section>

        <section className="mt-16 pt-14 border-t border-ink/10">
          <h2 className="font-display text-xl font-semibold text-ink mb-2">
            Upcoming tours
          </h2>
          <p className="text-sm text-mute mb-8">
            Dates and prices will be live soon. Get in touch if you want first dibs.
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingTours.map((tour) => (
              <TourCard key={`${tour.destination}-${tour.title}`} {...tour} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
