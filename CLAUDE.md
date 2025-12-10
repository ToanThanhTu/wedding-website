# CLAUDE.md - Wedding Invitation Project

## Overview

Wedding website for Thanh Toàn (Trevor) & Catharine. Event: December 29, 2025 in Vietnam.

**Tech:** Next.js 16 + React 19 + TypeScript + Tailwind v4 + Motion

---

## Project Structure

```
src/
├── app/
│   ├── api/rsvp/route.ts    # RSVP endpoint (email + Google Sheets)
│   ├── gallery/page.tsx     # Photo gallery page
│   ├── layout.tsx           # Root layout with Header
│   ├── page.tsx             # Homepage with snap scroll sections
│   └── globals.css          # Tailwind + OKLCH color tokens
│
├── components/
│   ├── AboutUs/             # Couple intro with PersonCard
│   ├── Banner/              # Hero with personalized greeting
│   ├── Footer/              # Thank you + navigation
│   ├── Gallery/             # Masonry photo grid
│   ├── GalleryTeaser/       # Animated CTA with rotating rings
│   ├── Header/              # Responsive nav (Desktop/Mobile)
│   ├── Location/            # Event details (ceremony + reception)
│   ├── MusicPlayer/         # Background audio with mute toggle
│   ├── RSVP/                # Form with glassmorphism styling
│   └── ui/                  # shadcn/ui + custom components
│
├── data/
│   ├── about-us.ts          # Couple profile data
│   ├── event.ts             # Date, times, venues, map links
│   └── gallery.ts           # Photo metadata array
│
├── emails/
│   └── RSVPEmail.tsx        # React Email template
│
├── fonts/
│   ├── alexBrush.ts         # Script font (headings)
│   └── baskervville.ts      # Serif font (body)
│
└── hooks/
    └── useMediaQuery.ts     # Responsive breakpoint hook
```

---

## Key Components

### Homepage Sections (`src/app/page.tsx`)

```tsx
<main className="snap-y snap-mandatory">
  <Banner /> // #home - Hero with "Dear [Guest]" greeting
  <AboutUs /> // #about-us - Couple introduction
  <Location /> // #location - Ceremony & reception details
  <RSVP /> // #rsvp - Form (mobile/desktop variants)
  <GalleryTeaser /> // Animated gallery CTA
  <Footer /> // #footer - Thank you message
</main>
```

### RSVP Form (`src/components/RSVP/Form.tsx`)

- Glassmorphism: `bg-white/30 backdrop-blur-xl`
- Floating labels: `text-gray-700` for contrast
- Toggle buttons: `ring-2 ring-white` on selection
- Validation: React Hook Form + Zod
- Success: Different messages for attending/not attending

### Header (`src/components/Header/`)

- Responsive: `HeaderDesktop.tsx` / `HeaderMobile.tsx`
- QueryLink preserves `?guest=` param across navigation
- Blur background after 100px scroll
- MusicPlayer integrated in desktop nav

### Gallery (`src/components/Gallery/`)

- CSS columns masonry: 2 cols mobile, 3 tablet, 4 desktop
- Lazy loading with Next.js Image
- Hover scale effect (1.05x)

---

## API Routes

### POST `/api/rsvp`

```ts
// Request
{ fullName: string, attending: 'yes' | 'no', guests?: number, notes?: string }

// Response
{ success: true, data: { id: 'email_id' } }
```

**Actions:**

1. Send email via Resend
2. Append to Google Sheets (non-blocking)

**Environment Variables:**

```env
RESEND_API_KEY=re_xxxxx
WEDDING_EMAIL=you@example.com
GOOGLE_SHEETS_SPREADSHEET_ID=xxxxx
GOOGLE_SHEETS_CLIENT_EMAIL=xxxxx
GOOGLE_SHEETS_PRIVATE_KEY=xxxxx
```

---

## Data Files

### `src/data/event.ts`

- Date: "Monday, 29th December, 2025"
- Ceremony: 9:00 AM at Hòa Giang Restaurant
- Reception: 5:00 PM at Royal Palace
- Google Maps links included

### `src/data/about-us.ts`

- Groom: Từ Thanh Toàn, Instagram: TrevorTu3005
- Bride: Catharine Widjaya, Instagram: Catharine.Widjaya

---

## UI Components (`src/components/ui/`)

| Component               | Purpose                                       |
| ----------------------- | --------------------------------------------- |
| `button.tsx`            | CVA variants (default, outline, ghost, etc.)  |
| `card.tsx`              | Compound component with Header/Content/Footer |
| `floating-input.tsx`    | Animated floating label input                 |
| `floating-textarea.tsx` | Animated floating label textarea              |
| `field.tsx`             | Form field wrapper with error handling        |
| `QueryLink.tsx`         | Link preserving URL query params              |

---

## Hooks

### `useMediaQuery(query)`

```ts
const isDesktop = useMediaQuery('md') // >= 768px
const isCustom = useMediaQuery('(min-width: 900px)')
```

---

## Animation Patterns

```tsx
// Scroll-triggered animation
;<motion.div
  initial={{opacity: 0, y: 30}}
  whileInView={{opacity: 1, y: 0}}
  viewport={{once: true, amount: 0.3}}
  transition={{duration: 0.8}}
/>

// Staggered children
const container = {animate: {transition: {staggerChildren: 0.1}}}
const item = {initial: {opacity: 0}, animate: {opacity: 1}}
```

---

## Commands

```bash
bun dev          # Dev server
bun build        # Production build
bun lint         # ESLint check
bun format:fix   # Prettier fix
```

---

## Path Aliases

```json
"@components/*" → "./src/components/*"
"@emails/*"     → "./src/emails/*"
"@fonts/*"      → "./src/fonts/*"
"@hooks/*"      → "./src/hooks/*"
```

---

**Last Updated:** 2025-12-10
