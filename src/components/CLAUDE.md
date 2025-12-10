# Components Directory

## Structure

```
components/
├── AboutUs/          # Couple introduction
├── Banner/           # Hero section
├── Footer/           # Footer with navigation
├── Gallery/          # Photo masonry grid
├── GalleryTeaser/    # Animated gallery CTA
├── Header/           # Responsive navigation
├── Location/         # Event details
├── MusicPlayer/      # Background audio
├── RSVP/             # Form section
├── ui/               # Reusable UI components
└── lib/              # Utilities (cn function)
```

---

## Main Components

### Banner (`Banner/`)

- Full-screen hero with couple names (Alex Brush font)
- Personalized "Dear [Guest]" greeting from URL `?guest=` param
- Responsive background images (mobile/desktop)
- Scroll prompt button with animation

### Header (`Header/`)

- **HeaderDesktop.tsx**: Full nav + MusicPlayer
- **HeaderMobile.tsx**: Hamburger menu
- QueryLink component preserves guest param
- Blur background after 100px scroll
- Path-aware styling (white on home, black on gallery)

### AboutUs (`AboutUs/`)

- PersonCard displays name, photo, parents, Instagram
- Data from `src/data/about-us.ts`
- Desktop: Combined layout with background image
- Mobile: Stacked cards

### Location (`Location/`)

- Two events: Tea Ceremony (9 AM) + Reception (5 PM)
- Data from `src/data/event.ts`
- Google Maps links
- Animated dividers between sections

### RSVP (`RSVP/`)

- **Form.tsx**: Glassmorphism card (`bg-white/30 backdrop-blur-xl`)
- **RSVPDesktop.tsx**: Form with flanking image galleries
- **RSVPMobile.tsx**: Mobile-optimized layout
- Toggle buttons with `ring-2 ring-white` selected state
- Auto-scroll to gallery teaser on success

### Gallery (`Gallery/`)

- CSS columns masonry (2/3/4 cols responsive)
- Lazy loading with Next.js Image
- Hover scale effect (1.05x)
- Staggered scroll animations

### GalleryTeaser (`GalleryTeaser/`)

- Rotating broken circle SVG border (20s)
- Counter-rotating inner ring (15s)
- 12 floating particles with varied timing
- Pulse background + hover glow

### Footer (`Footer/`)

- Emerald background (`bg-emerald-950`)
- Script font "Thank You" heading
- Dynamic gallery/home link based on current page

### MusicPlayer (`MusicPlayer/`)

- Auto-play with browser policy fallback
- 50% volume, loops continuously
- Mute/unmute toggle with icons

---

## UI Components (`ui/`)

| File                    | Description                                                                     |
| ----------------------- | ------------------------------------------------------------------------------- |
| `button.tsx`            | CVA variants: default, destructive, outline, secondary, ghost, link             |
| `card.tsx`              | Compound: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter |
| `floating-input.tsx`    | Input with animated floating label (`text-gray-700`)                            |
| `floating-textarea.tsx` | Textarea with animated floating label                                           |
| `field.tsx`             | FieldGroup, Field, FieldLabel, FieldError, FieldDescription                     |
| `input.tsx`             | Basic styled input                                                              |
| `textarea.tsx`          | Basic styled textarea                                                           |
| `label.tsx`             | Radix Label wrapper                                                             |
| `dropdown-menu.tsx`     | Radix DropdownMenu                                                              |
| `separator.tsx`         | Radix Separator                                                                 |
| `QueryLink.tsx`         | Next.js Link preserving URL query params                                        |

---

## Patterns

### Client Components

```tsx
'use client'
import {useState} from 'react'
```

### Animation (Motion)

```tsx
<motion.div
  initial={{opacity: 0, y: 30}}
  whileInView={{opacity: 1, y: 0}}
  viewport={{once: true, amount: 0.3}}
/>
```

### Form Fields

```tsx
<Controller
  name="fieldName"
  control={form.control}
  render={({field, fieldState}) => (
    <Field data-invalid={fieldState.invalid}>
      <FloatingInput {...field} label="Label" />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
```

### Class Merging

```tsx
import {cn} from '@components/lib/utils'
;<div className={cn('base', condition && 'conditional')} />
```

---

**Last Updated:** 2025-12-10
