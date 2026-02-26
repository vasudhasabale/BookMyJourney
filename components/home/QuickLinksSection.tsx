import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";

const links = [
  { href: "/destinations", label: "Destinations", description: "Where we go" },
  { href: "/tours", label: "Tours", description: "Curated experiences" },
  { href: "/about", label: "About us", description: "Who we are" },
  { href: "/contact", label: "Contact", description: "Say hello" },
];

export default function QuickLinksSection() {
  return (
    <section className="border-t border-ink/8 bg-paper">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
          Explore
        </h2>
        <ul className="mt-8 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {links.map(({ href, label, description }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex items-start justify-between gap-4 border-b border-ink/8 py-5 no-underline transition hover:bg-paper-dark/50 sm:border-b-0 sm:border-r sm:border-ink/8 sm:px-4 sm:py-6 sm:last:border-r-0"
              >
                <div>
                  <span className="font-medium text-ink group-hover:text-accent">
                    {label}
                  </span>
                  <p className="mt-0.5 text-sm text-mute">
                    {description}
                  </p>
                </div>
                <HiOutlineArrowRight className="mt-1 h-4 w-4 shrink-0 text-mute transition group-hover:translate-x-0.5 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
