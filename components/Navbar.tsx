"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX, HiOutlineUser, HiOutlineLogout } from "react-icons/hi";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/tours", label: "Tours" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, loading, signOut } = useAuth();

  return (
    <header className="site-navbar sticky top-0 z-50 w-full border-b border-white/10 backdrop-blur-sm" style={{ backgroundColor: "#1e3a5f", color: "#fff" }}>
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="font-display text-xl font-semibold text-white no-underline transition hover:text-white/90"
        >
          BookMyJourney
        </Link>

        <div className="hidden md:flex md:items-center md:gap-8">
        <ul className="flex items-center gap-8">
          {navItems.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`group relative inline-block text-sm font-medium text-white/80 transition hover:text-white
                    ${isActive ? "text-white" : ""}
                  `}
                >
                  {label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-white" />
                  )}
                  {!isActive && (
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-[width] duration-200 group-hover:w-full" aria-hidden />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
          <div className="flex items-center gap-6">
            {!loading && (
              <>
                {user ? (
                  <>
                    <span className="text-sm text-white/80 flex items-center gap-1.5">
                      <HiOutlineUser className="h-4 w-4" />
                      {user.name || user.email}
                    </span>
                    <button
                      type="button"
                      onClick={() => signOut()}
                      className="text-sm font-medium text-white/80 transition hover:text-white flex items-center gap-1.5"
                    >
                      <HiOutlineLogout className="h-4 w-4" />
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/signin"
                      className="text-sm font-medium text-white/80 transition hover:text-white"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/signup"
                      className="inline-block border border-white px-4 py-2 text-sm font-semibold text-white no-underline transition hover:bg-white hover:text-navy"
                    >
                      Sign up
                    </Link>
                  </>
                )}
                <Link
                  href="/admin"
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  Admin
                </Link>
                <Link
                  href="/booking"
                  className="inline-block border-2 border-white px-4 py-2 text-sm font-semibold text-white no-underline transition hover:bg-white hover:text-navy"
                >
                  Book now
                </Link>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center text-white md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiOutlineX className="h-6 w-6" /> : <HiOutlineMenu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy-light px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {navItems.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2.5 text-sm font-medium ${pathname === href ? "text-white" : "text-white/80"}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            {!loading && user && (
              <li className="border-t border-white/10 pt-2">
                <span className="block py-2 text-sm text-white/80">{user.name || user.email}</span>
                <button
                  type="button"
                  onClick={() => { signOut(); setMobileOpen(false); }}
                  className="flex items-center gap-2 py-2 text-sm text-white/80 w-full"
                >
                  <HiOutlineLogout className="h-4 w-4" /> Sign out
                </button>
              </li>
            )}
            {!loading && !user && (
              <>
                <li className="border-t border-white/10 pt-2">
                  <Link href="/signin" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-white/80">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link href="/signup" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-white/80">
                    Sign up
                  </Link>
                </li>
              </>
            )}
            <li className="mt-2 border-t border-white/10 pt-3">
              <Link href="/admin" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-white/80">
                Admin
              </Link>
            </li>
            <li>
              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="mt-2 block border-2 border-white py-2.5 text-center text-sm font-semibold text-white"
              >
                Book now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
