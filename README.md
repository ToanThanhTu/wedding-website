# Trevor & Catharine Wedding Invitation

A modern, elegant wedding invitation website built with Next.js 16, featuring RSVP form, email
notifications, and smooth animations.

## Features

- 🎨 Elegant design with custom fonts (Alex Brush, Baskervville)
- 📱 Fully responsive (mobile & desktop)
- ✨ Smooth scroll animations with Motion library
- 📝 RSVP form with validation (Zod + React Hook Form)
- 📧 Automated email notifications via Resend
- 🎯 SEO optimized with Next.js App Router
- ♿ Accessible UI components (Radix UI primitives)
- 🌙 Dark mode support (CSS variables)

## Tech Stack

- **Framework:** Next.js 16.0.3 (React 19.2.0)
- **Language:** TypeScript 5.9.3
- **Styling:** Tailwind CSS 4.1.17
- **Animations:** Motion 12.23.24
- **Form:** React Hook Form 7.66.1 + Zod 4.1.12
- **Email:** Resend 6.5.2 + React Email 1.0.1
- **UI Components:** Radix UI + shadcn/ui
- **Package Manager:** Bun

## Prerequisites

- Node.js 18+ or Bun
- Resend account (for email notifications)

## Getting Started

### 1. Install Dependencies

```bash
bun install
# or
npm install
```

### 2. Environment Setup

Create `.env.local` file:

```env
# Resend API Key (get from https://resend.com/api-keys)
RESEND_API_KEY=re_your_api_key_here

# Email to receive RSVP notifications
WEDDING_EMAIL=your-email@example.com
```

### 3. Run Development Server

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
bun run build
bun start
```

## Project Structure

```
src/
├── app/
│   ├── api/rsvp/          # RSVP API endpoint
│   ├── gallery/           # Gallery page (placeholder)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/
│   ├── Banner/            # Hero section
│   ├── Header/            # Navigation
│   ├── RSVP/              # RSVP section & form
│   ├── Location/          # When & Where info
│   ├── Footer/            # Footer section
│   └── ui/                # Reusable UI components
├── emails/
│   └── RSVPEmail.tsx      # Email template
└── fonts/                 # Custom fonts
```

## Scripts

```bash
bun dev          # Start dev server
bun build        # Build for production
bun start        # Start production server
bun lint         # Run ESLint
bun format       # Check formatting
bun format:fix   # Fix formatting
```

## Customization

### Update Wedding Details

Edit in respective components:

- **Names:** `src/components/Banner/Banner.tsx`
- **Date/Time:** `src/components/Location/Location.tsx`
- **Venue:** `src/components/Location/Location.tsx`

### Replace Images

Place images in `public/` directory:

- `main_mobile.webp` - Hero banner
- `when.webp` - When section background
- `where.webp` - Where section background
- `leaves-background.jpg` - RSVP section background

### Email Configuration

Update sender in `src/app/api/rsvp/route.ts`:

```ts
from: 'RSVP <rsvp@yourdomain.com>', // Replace with your verified domain
```

## Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Docker

```bash
docker build -t wedding-invitation .
docker run -p 3000:3000 wedding-invitation
```

## License

MIT

## Support

For issues or questions, create an issue on GitHub.
