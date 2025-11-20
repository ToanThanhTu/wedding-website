# Components Directory

## Overview

Reusable React components for the wedding invitation website. All components use TypeScript and
follow Next.js 16 App Router conventions.

## Structure

```
components/
├── Banner/         # Hero section
├── Header/         # Navigation
├── RSVP/           # RSVP section & form
├── Location/       # When & Where info
├── Footer/         # Footer section
├── ui/             # shadcn/ui base components
└── lib/            # Utility functions
```

## Component Patterns

### Client Components

All interactive components require `'use client'` directive:

```tsx
'use client'

import {useState} from 'react'

export default function MyComponent() {
  const [state, setState] = useState()
  // ...
}
```

### Animation Pattern

Using Motion library with scroll triggers:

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

### Export Pattern

- `Component.tsx` - Main component file
- `index.tsx` - Re-export for clean imports

```tsx
// index.tsx
import Component from '@components/Component/Component'
export {Component}
```

## Key Components

### Banner (`Banner/`)

- Full-screen hero section
- Animated couple names with decorative elements
- Scroll prompt button
- Background image with overlay

### Header (`Header/`)

- Sticky navigation with hide-on-scroll behavior
- Smart home link (scroll vs navigate)
- Blur background on scroll
- Motion-based animations

### RSVP (`RSVP/`)

- **RSVP.tsx:** Section wrapper with background
- **Form.tsx:** Form with validation and API submission
- Uses React Hook Form + Zod
- Success/error feedback
- Loading states

### Location (`Location/`)

- Two-article layout (When & Where)
- Background images with overlays
- Scroll-triggered animations
- Responsive text sizing

### Footer (`Footer/`)

- Thank you message
- Gallery page link
- Copyright information
- Decorative divider with animation

## UI Components (`ui/`)

shadcn/ui components with Radix UI primitives:

- **button.tsx** - Button with variants
- **card.tsx** - Card with header/content/footer
- **input.tsx** - Text input with validation
- **textarea.tsx** - Multi-line text input
- **label.tsx** - Form labels
- **field.tsx** - Complex form field wrapper
- **dropdown-menu.tsx** - Accessible dropdown
- **separator.tsx** - Visual separator

## Styling

### Tailwind CSS

Use Tailwind utility classes:

```tsx
<div className="flex items-center justify-center gap-4 p-6">
```

### Custom Styles

Avoid inline styles. Use:

1. Tailwind utilities (preferred)
2. CSS variables from `globals.css`
3. Component-specific CSS modules (if needed)

### Responsive Design

Mobile-first approach:

```tsx
// Mobile default, desktop override
<div className="text-sm md:text-lg">
```

## Forms

### Validation Pattern

```tsx
// Define Zod schema
const schema = z.object({
  field: z.string().min(1, 'Required'),
})

// Use with React Hook Form
const form = useForm({
  resolver: zodResolver(schema),
})
```

### Field Pattern

```tsx
<Controller
  name="fieldName"
  control={form.control}
  render={({field, fieldState}) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel>Label</FieldLabel>
      <Input {...field} />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
```

## Best Practices

1. **Type Safety:** Always use TypeScript interfaces/types
2. **Accessibility:** Use semantic HTML and ARIA attributes
3. **Performance:** Lazy load images, minimize re-renders
4. **Reusability:** Extract common patterns to ui/ components
5. **Documentation:** Add JSDoc comments to exported components

## Adding New Components

1. Create directory: `components/NewComponent/`
2. Add component file: `NewComponent.tsx`
3. Add index file: `index.tsx`
4. Export from parent index if needed
5. Add JSDoc documentation
6. Update this CLAUDE.md

## Common Utilities

### Class Name Merging

```tsx
import {cn} from '@components/lib/utils'
;<div className={cn('base-classes', conditional && 'conditional-classes')} />
```

### Font Usage

```tsx
import alexBrush from '@fonts/alexBrush'
;<h1 className={`${alexBrush.className} text-4xl`}>Text</h1>
```

## Testing

(Not yet implemented)

Consider adding:

- Unit tests for utility functions
- Component tests with Testing Library
- Visual regression tests with Chromatic
