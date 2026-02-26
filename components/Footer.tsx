import Link from "next/link";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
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
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
  { href: "#", label: "Cancellation" },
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
    <footer className="site-footer border-t border-white/10 text-white" style={{ backgroundColor: "#1e3a5f", color: "#fff" }}>
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" className="font-display text-lg font-semibold text-white no-underline">
              BookMyJourney
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              We plan journeys, not just trips. Real places, real people, real stories.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white/60 transition hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">Explore</p>
            <ul className="mt-3 space-y-2">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/80 no-underline transition hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">Contact</p>
            <ul className="mt-3 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <HiOutlineLocationMarker className="mt-0.5 h-4 w-4 shrink-0 text-white/90" />
                <span>123 Travel Street, Adventure City, AC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <HiOutlinePhone className="h-4 w-4 shrink-0 text-white/90" />
                <a href="tel:+1234567890" className="no-underline transition hover:text-white">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HiOutlineMail className="h-4 w-4 shrink-0 text-white/90" />
                <a href="mailto:hello@bookmyjourney.com" className="no-underline transition hover:text-white">
                  hello@bookmyjourney.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/50">
            © {currentYear} BookMyJourney
          </p>
          <ul className="flex flex-wrap gap-6 text-sm">
            {legalLinks.map(({ href, label }) => (
              <li key={label}>
                <Link href={href} className="text-white/50 no-underline transition hover:text-white/80">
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
