# BookMyJourney – Site structure & design

Small-step reference for the travel agency site (destinations → booking).

## Tech stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Icons** (hi, fa)

## Design tokens (Tailwind)
- **brand-navy** `#0f172a` – headers, footer bg
- **brand-teal** `#0d9488` – primary/CTA, links
- **brand-amber** `#f59e0b` – admin accent
- **brand-cream** / **stone-50** – page background
- **Fonts:** Outfit (display), DM Sans (body) via `next/font/google`

## Navbar (`components/Navbar.tsx`)
- Sticky, white/95 + backdrop blur
- **Menu items:** Home, Destinations, Tours, About, Contact, Booking
- **Admin** link (right) + **Book Now** CTA
- Mobile: hamburger → slide-down menu with same links
- Active state: teal bg + text

## Footer (`components/Footer.tsx`)
- Dark navy bg, 3 columns on desktop:
  1. **Brand** – logo, short tagline, social icons (Facebook, Twitter, Instagram, LinkedIn)
  2. **Quick links** – same as nav (Home, Destinations, Tours, About, Contact, Booking)
  3. **Contact** – address, phone, email (placeholder)
- Bottom row: copyright + legal (Privacy, Terms, Cancellation) – links are `#` for now

## Pages (all empty shells)
| Route        | File                 | Purpose              |
|-------------|----------------------|----------------------|
| `/`         | `app/page.tsx`       | Home                 |
| `/destinations` | `app/destinations/page.tsx` | Destinations list |
| `/tours`    | `app/tours/page.tsx` | Tours list           |
| `/about`    | `app/about/page.tsx` | About us             |
| `/contact`  | `app/contact/page.tsx` | Contact form/info  |
| `/booking`  | `app/booking/page.tsx` | Booking flow      |
| `/admin`    | `app/admin/page.tsx` | Admin dashboard      |

## Next steps (when you're ready)
- Add destination/tour data (DB or API)
- Build destination & tour listing + detail pages
- Add booking flow and admin CRUD
- Replace footer/legal placeholders with real routes
