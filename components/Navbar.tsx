"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX, HiOutlineGlobeAlt, HiOutlineCalendar, HiOutlineUser } from "react-icons/hi";
import { FaMapMarkerAlt, FaInfoCircle, FaEnvelope, FaBook } from "react-icons/fa";

const navItems = [
  { href: "/", label: "Home", icon: HiOutlineGlobeAlt },
  { href: "/destinations", label: "Destinations", icon: FaMapMarkerAlt },
  { href: "/tours", label: "Tours", icon: HiOutlineCalendar },
  { href: "/about", label: "About", icon: FaInfoCircle },
  { href: "/contact", label: "Contact", icon: FaEnvelope },
  { href: "/booking", label: "Booking", icon: FaBook },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-white/95 backdrop-blur-md shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-brand-navy transition hover:text-brand-teal"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-teal text-white">
            <HiOutlineGlobeAlt className="h-5 w-5" />
          </span>
          <span>BookMyJourney</span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition
                    ${isActive
                      ? "bg-brand-teal/10 text-brand-teal"
                      : "text-stone-600 hover:bg-stone-100 hover:text-brand-navy"
                    }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Admin + CTA (desktop) */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/admin"
            className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition
              ${pathname === "/admin"
                ? "bg-brand-amber/15 text-amber-700"
                : "text-stone-600 hover:bg-stone-100 hover:text-brand-navy"
              }`}
          >
            <HiOutlineUser className="h-4 w-4" />
            Admin
          </Link>
          <Link
            href="/booking"
            className="rounded-lg bg-brand-teal px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiOutlineX className="h-6 w-6" /> : <HiOutlineMenu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium
                      ${isActive ? "bg-brand-teal/10 text-brand-teal" : "text-stone-600"}
                    `}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-stone-200 pt-2 mt-2">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-stone-600"
              >
                <HiOutlineUser className="h-4 w-4" />
                Admin
              </Link>
            </li>
            <li>
              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex justify-center rounded-lg bg-brand-teal py-2.5 text-sm font-semibold text-white"
              >
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
