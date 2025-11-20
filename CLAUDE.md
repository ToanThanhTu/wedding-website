# CLAUDE.md - Wedding Invitation Project

## Project Overview

Modern wedding invitation website for Trevor & Catharine, featuring RSVP functionality with email
notifications, smooth animations, and responsive design.

**Live Demo:** [To be deployed] **Tech:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 +
Motion

---

## Architecture

### Tech Stack

- **Framework:** Next.js 16.0.3 with App Router
- **Runtime:** React 19.2.0 (latest)
- **Language:** TypeScript 5.9.3 (strict mode)
- **Styling:** Tailwind CSS 4.1.17 (v4 with PostCSS)
- **Animations:** Motion 12.23.24 (Framer Motion alternative)
- **Forms:** React Hook Form 7.66.1 + Zod 4.1.12
- **Email:** Resend 6.5.2 + React Email 1.0.1
- **UI:** Radix UI + shadcn/ui components
- **Package Manager:** Bun

### Project Structure

```
wedding-invitation-sydney/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/rsvp/route.ts  # RSVP API endpoint (POST)
│   │   ├── gallery/           # Gallery page (placeholder)
│   │   ├── layout.tsx         # Root layout with Header
│   │   ├── page.tsx           # Homepage (Banner + RSVP + Location + Footer)
│   │   └── globals.css        # Tailwind + design tokens
│   │
│   ├── components/
│   │   ├── Banner/            # Hero section with animated text
│   │   ├── Header/            # Sticky nav with hide-on-scroll
│   │   ├── RSVP/              # RSVP section + form
│   │   ├── Location/          # When & Where sections
│   │   ├── Footer/            # Footer with thank you message
│   │   └── ui/                # shadcn/ui components
│   │
│   ├── emails/
│   │   └── RSVPEmail.tsx      # React Email template
│   │
│   └── fonts/                 # Google Fonts wrappers
│       ├── alexBrush.ts       # Script font for headings
│       └── baskervville.ts    # Serif font for body
│
├── public/                     # Static assets
│   ├── main_mobile.webp       # Hero image
│   ├── when.webp              # When section background
│   ├── where.webp             # Where section background
│   └── leaves-background.jpg  # RSVP background
│
├── Configuration
│   ├── tsconfig.json          # TS config with path aliases
│   ├── next.config.ts         # Next.js standalone output
│   ├── tailwind.config.ts     # Tailwind v4 (CSS-based)
│   ├── components.json        # shadcn/ui config
│   ├── eslint.config.mjs      # Strict ESLint rules
│   ├── .prettierrc            # Code formatting
│   └── .env.example           # Required env vars
│
└── Documentation
    ├── README.md              # User-facing setup guide
    ├── CLAUDE.md              # This file (architecture)
    └── src/**/CLAUDE.md       # Component-specific docs
```

---

## Key Components

### 1. Homepage Flow (`src/app/page.tsx`)

Four main sections, rendered in order:

```tsx
<main>
  <Banner /> // Hero with couple names
  <RSVP /> // Form section
  <Location /> // When & Where info
  <Footer /> // Thank you + gallery link
</main>
```

### 2. RSVP System

**Frontend (`src/components/RSVP/Form.tsx`):**

- React Hook Form for state management
- Zod schema validation (name, guests, attending, notes)
- Number input type coercion (string → number)
- Success/error feedback messages
- Loading states during submission

**Backend (`src/app/api/rsvp/route.ts`):**

- POST endpoint for form submissions
- Server-side validation
- Resend email service integration
- Error logging and handling

**Email (`src/emails/RSVPEmail.tsx`):**

- React Email component (JSX → HTML)
- Styled with inline CSS objects
- Color-coded attending status
- Professional layout

### 3. Animation System

Uses Motion library with scroll triggers:

```tsx
<motion.div
  initial={{opacity: 0, y: 30}}
  whileInView={{opacity: 1, y: 0}}
  viewport={{once: true, amount: 0.3}}
  transition={{duration: 0.8, ease: 'easeOut'}}
>
  {content}
</motion.div>
```

**Patterns:**

- `initial` - Starting state (hidden)
- `whileInView` - Animated state when scrolled into view
- `viewport.once` - Only animate once
- `viewport.amount` - Trigger when 30% visible

### 4. Header Behavior

Smart hide-on-scroll header:

```tsx
useMotionValueEvent(scrollY, 'change', (latest) => {
  if (latest > previous && latest > 20) {
    setHidden(true) // Hide when scrolling down
  } else {
    setHidden(false) // Show when scrolling up
  }
  setScrolled(latest > 100) // Add blur background
})
```

---

## Design System

### Typography

- **Headings:** Alex Brush (script font)
- **Body:** Baskervville (serif font)
- **UI:** System fonts (Tailwind defaults)

### Colors (CSS Variables)

Defined in `src/app/globals.css` using OKLCH color space:

```css
--color-primary: oklch(0.7 0.14 180); /* Teal/Emerald */
--color-secondary: oklch(0.96 0.01 180); /* Light gray */
```

### Responsive Breakpoints

- **Mobile:** < 768px (default)
- **Desktop:** >= 768px (`md:` prefix)

---

## API Routes

### POST `/api/rsvp`

Handle RSVP form submissions.

**Request Body:**

```json
{
  "name": "John Doe",
  "attending": "yes" | "no",
  "guests": 0-10,
  "notes": "Optional message (max 500 chars)"
}
```

**Response:**

```json
// Success (200)
{
  "success": true,
  "data": { "id": "email_id" }
}

// Error (400/500)
{
  "error": "Error message"
}
```

**Environment Variables:**

- `RESEND_API_KEY` - Resend API key
- `WEDDING_EMAIL` - Recipient email address

---

## Data Flow

### RSVP Submission Flow

```
User fills form
    ↓
Client-side validation (Zod)
    ↓
POST to /api/rsvp
    ↓
Server validation
    ↓
Send email via Resend
    ↓
Return success/error
    ↓
Show feedback message
    ↓
Reset form (on success)
```

---

## Configuration

### Path Aliases (`tsconfig.json`)

```json
{
  "@components/*": ["./src/components/*"],
  "@emails/*": ["./src/emails/*"],
  "@fonts/*": ["./src/fonts/*"],
  "@hooks/*": ["./src/hooks/*"],
  "@modules/*": ["./src/modules/*"],
  "@tools/*": ["./src/tools/*"]
}
```

### Environment Variables

Required in `.env.local`:

```env
RESEND_API_KEY=re_xxxxx          # From resend.com
WEDDING_EMAIL=you@example.com    # Where to receive RSVPs
```

---

## Development Workflow

### Commands

```bash
bun dev          # Start dev server (localhost:3000)
bun build        # Production build
bun start        # Start production server
bun lint         # Run ESLint
bun format:fix   # Auto-fix formatting
```

### Pre-commit Hooks

Husky + lint-staged runs on commit:

1. ESLint on staged `.ts/.tsx` files
2. Prettier formatting
3. TypeScript type checking
4. Blocks commit if errors

### Code Style

- **Prettier:** 100 char width, single quotes, trailing commas
- **ESLint:** Strict TypeScript, React, Next.js rules
- **Conventions:**
  - Use `'use client'` for interactive components
  - Prefer named exports for utils
  - Default export for components
  - JSDoc comments for public APIs

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel dashboard
3. Add environment variables
4. Deploy automatically on push

### Docker

```bash
docker build -t wedding-invitation .
docker run -p 3000:3000 wedding-invitation
```

Uses `output: 'standalone'` in `next.config.ts` for optimized Docker builds.

---

## Performance Optimizations

- **Image Optimization:** Next.js Image component with WebP
- **Font Optimization:** `next/font` with font subsetting
- **Code Splitting:** Automatic route-based splitting
- **Lazy Loading:** Images load as they enter viewport
- **Animation Performance:** GPU-accelerated transforms (translateY, opacity)
- **Bundle Analysis:** Run `bun build` and check `.next/` output

---

## Security Considerations

- **API Keys:** Never exposed to client (server-only)
- **CSRF:** Next.js built-in protection
- **Rate Limiting:** Consider adding (not implemented)
- **Input Validation:** Zod schema on client + server
- **XSS Prevention:** React auto-escaping
- **Email Spoofing:** Verify domain in Resend

---

## Testing Strategy

**Current State:** No tests implemented

**Recommended:**

- Unit: Vitest for utils/helpers
- Integration: Testing Library for components
- E2E: Playwright for critical flows (RSVP submission)

---

## Future Enhancements

- [ ] Gallery page implementation
- [ ] Admin dashboard for RSVP management
- [ ] Calendar invite generation
- [ ] Multiple language support
- [ ] Directions/map integration
- [ ] Photo upload from guests
- [ ] Real-time RSVP counter

---

## Troubleshooting

### Common Issues

**Module not found errors:**

- Restart dev server after adding path aliases
- Check `tsconfig.json` paths match file structure

**Email not sending:**

- Verify `RESEND_API_KEY` is correct
- Check Resend dashboard for error logs
- Verify sender domain (use `onboarding@resend.dev` for testing)

**Build errors:**

- Run `bun lint` to check for ESLint errors
- Check `tsconfig.json` for strict mode issues
- Verify all imports are correct

---

## Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Motion Docs](https://motion.dev)
- [Resend Docs](https://resend.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

---

**Last Updated:** 2025-11-21 **Maintainer:** Trevor & Catharine
