import Link from "next/link";
import { HiOutlineGlobeAlt, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/tours", label: "Tours" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/booking", label: "Booking" },
];

const legalLinks = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
  { href: "#", label: "Cancellation Policy" },
];

const socialLinks = [
  { href: "#", icon: FaFacebookF, label: "Facebook" },
  { href: "#", icon: FaTwitter, label: "Twitter" },
  { href: "#", icon: FaInstagram, label: "Instagram" },
  { href: "#", icon: FaLinkedinIn, label: "LinkedIn" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-brand-navy text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-teal text-white">
                <HiOutlineGlobeAlt className="h-5 w-5" />
              </span>
              BookMyJourney
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              Your trusted travel partner. Discover destinations, book trips, and create memories that last a lifetime.
            </p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-stone-400 transition hover:bg-brand-teal hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition hover:text-brand-teal hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <HiOutlineLocationMarker className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                <span>123 Travel Street, Adventure City, AC 12345</span>
              </li>
              <li className="flex items-center gap-2">
                <HiOutlinePhone className="h-4 w-4 shrink-0 text-brand-teal" />
                <a href="tel:+1234567890" className="transition hover:text-brand-teal hover:underline">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineMail className="h-4 w-4 shrink-0 text-brand-teal" />
                <a href="mailto:hello@bookmyjourney.com" className="transition hover:text-brand-teal hover:underline">
                  hello@bookmyjourney.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-stone-500">
            © {currentYear} BookMyJourney. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-6 text-sm">
            {legalLinks.map(({ href, label }) => (
              <li key={label}>
                <Link href={href} className="transition hover:text-brand-teal hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
