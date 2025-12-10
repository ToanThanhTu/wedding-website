# Trevor & Catharine Wedding

Wedding invitation website with RSVP form, photo gallery, and background music.

## Tech Stack

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4 + Motion animations
- React Hook Form + Zod validation
- Resend email + Google Sheets storage

## Quick Start

```bash
bun install
cp .env.example .env.local  # Add your keys
bun dev
```

## Environment Variables

```env
RESEND_API_KEY=re_xxxxx
WEDDING_EMAIL=you@example.com
GOOGLE_SHEETS_SPREADSHEET_ID=xxxxx
GOOGLE_SHEETS_CLIENT_EMAIL=xxxxx
GOOGLE_SHEETS_PRIVATE_KEY=xxxxx
```

## Project Structure

```
src/
├── app/           # Pages and API routes
├── components/    # React components
├── data/          # Event and profile data
├── emails/        # Email templates
├── fonts/         # Google Fonts
└── hooks/         # Custom hooks
```

## Features

- Personalized greetings via `?guest=Name` URL param
- RSVP form with email + spreadsheet submission
- Photo gallery with masonry layout
- Background music player
- Responsive design (mobile/desktop)
- Scroll-triggered animations

## Commands

```bash
bun dev          # Development
bun build        # Production build
bun lint         # ESLint
bun format:fix   # Prettier
```

## Customization

Edit data files in `src/data/`:

- `event.ts` - Date, venues, times
- `about-us.ts` - Couple profiles
- `gallery.ts` - Photo metadata

## Deployment

Optimized for Vercel or Docker (`output: 'standalone'`).

```bash
# Docker
docker build -t wedding .
docker run -p 3000:3000 wedding
```
