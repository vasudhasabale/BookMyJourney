# BookMyJourney – Design system

Design choices are intentional so the site feels **human-crafted**, not AI/template-generated.

## Principles

- **Editorial travel** – Warm, magazine-like feel. Serif for headlines, readable sans for body.
- **One accent** – Burnt sienna only. No teal/purple/gradient clichés.
- **Asymmetric layouts** – Left-aligned hero, varied section widths, not everything centered.
- **Varied components** – Border accents, underlines, mixed radii. Not every card/button looks the same.
- **Restraint** – No icon on every nav item, no “Welcome to…” hero. Copy is short and specific.

## Tokens

| Token | Value | Use |
|-------|--------|-----|
| **Ink** | `#1a1a1a` | Primary text, nav, footer bg |
| **Paper** | `#f8f6f3` | Page background |
| **Paper-dark** | `#ebe8e3` | Section backgrounds |
| **Accent** | `#b8522a` | CTAs, links, borders |
| **Mute** | `#6b6b6b` | Secondary text |

## Typography

- **Display (headings):** Lora (serif). Use `font-display`, `text-display-lg` / `text-display-md` for hero and section titles.
- **Body:** Source Sans 3. Use `font-body` (default on `body`).

## Layout

- **Max width:** `max-w-wide` (52rem) for main content; `max-w-content` (65ch) for long-form text.
- **Spacing:** `px-5 sm:px-8`, `py-14 sm:py-20` for sections. Avoid always using multiples of 4.

## Components

- **Nav:** Text links with optional underline on active/hover. Primary CTA = bordered button (not filled pill).
- **Footer:** Ink background, “Explore” + “Contact” columns. Social as simple icon links.
- **Page titles:** Left-aligned with `accent-border-left` (4px left border + padding).
- **Hero:** Left-aligned headline + tagline + two CTAs (bordered + text link with arrow).
- **Sections:** Alternate `bg-paper` and `bg-paper-dark`; use `grain` utility for subtle texture where needed.

## What we avoid

- Teal/cyan/navy gradients
- Rounded-lg on every element
- Icons in every nav link
- Centered hero with “Welcome to [Product]”
- Three identical columns everywhere
- Inter/Roboto-only typography

## Files

- `tailwind.config.ts` – colors, fonts, maxWidth
- `app/globals.css` – CSS variables, `.grain`, `.accent-border-left`
- `components/Navbar.tsx`, `components/Footer.tsx` – layout chrome
- `components/home/*` – hero, intro, quick links

When adding new pages or components, reuse these tokens and patterns so the site stays consistent and human-feeling.
