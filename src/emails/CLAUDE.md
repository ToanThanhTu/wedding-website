# Email Templates

## Overview

React Email components for transactional emails. Uses JSX syntax compiled to HTML for email clients.

## Technology

- **Library:** @react-email/components
- **Service:** Resend
- **Format:** JSX → HTML

## Templates

### RSVPEmail (`RSVPEmail.tsx`)

Email template for RSVP notifications.

**Props:**

```tsx
interface RSVPEmailProps {
  name: string // Guest name
  guests?: number // Number of additional guests (0-10)
  attending: 'yes' | 'no' // Attendance status
  notes?: string // Optional notes from guest
}
```

**Usage:**

```tsx
<RSVPEmail name="John Doe" attending="yes" guests={2} notes="Looking forward to it!" />
```

## Component Structure

```tsx
import {Html, Head, Body, Container, Section, Text, Heading, Hr} from '@react-email/components'

export default function EmailTemplate(props) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>{/* Email content */}</Container>
      </Body>
    </Html>
  )
}

// Inline styles (required for email clients)
const main = {
  backgroundColor: '#f6f9fc',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif',
}
```

## Styling

### Inline Styles Required

Email clients require inline styles:

```tsx
const heading = {
  color: '#333',
  fontSize: '24px',
  fontWeight: 'bold',
  margin: '40px 0',
}

<Heading style={heading}>Title</Heading>
```

### Color Palette

```ts
const colors = {
  primary: '#059669', // Green (yes/attending)
  danger: '#dc2626', // Red (no/not attending)
  text: '#333', // Dark gray
  textLight: '#666', // Medium gray
  border: '#e6ebf1', // Light gray
}
```

## Available Components

From `@react-email/components`:

- `<Html>` - Root element
- `<Head>` - Email head
- `<Body>` - Email body
- `<Container>` - Max-width wrapper
- `<Section>` - Content section
- `<Text>` - Paragraph text
- `<Heading>` - Heading (h1-h6)
- `<Hr>` - Horizontal rule
- `<Link>` - Hyperlink
- `<Button>` - Call-to-action button
- `<Img>` - Image
- `<Row>` / `<Column>` - Layout grid

## Testing Emails

### Local Preview

```bash
# Install React Email CLI
bun add -D react-email

# Start preview server
bunx react-email dev
```

Open `http://localhost:3000` to preview templates.

### Test Sending

Use Resend's test mode:

```ts
from: 'Test <onboarding@resend.dev>' // Test sender
```

## Best Practices

1. **Inline Styles:** Always use inline styles, never CSS classes
2. **Tables for Layout:** Email clients don't support flexbox/grid
3. **Fallback Fonts:** Use system fonts as fallbacks
4. **Image Alt Text:** Always provide alt text for images
5. **Plain Text:** Consider adding plain text version
6. **Testing:** Test in multiple email clients

## Email Client Compatibility

**Well Supported:**

- Gmail (Web, iOS, Android)
- Apple Mail (macOS, iOS)
- Outlook 365 (Web)

**Limited Support:**

- Outlook Desktop (uses Word rendering)

**Not Supported:**

- CSS Grid
- Flexbox
- CSS Variables
- Modern CSS features

## Adding New Templates

1. Create new file: `TemplateName.tsx`
2. Define props interface
3. Add JSDoc documentation
4. Use inline styles
5. Test in preview mode
6. Update API route to use template

## Common Patterns

### Conditional Content

```tsx
{
  attending === 'yes' && (
    <Section>
      <Text>Additional guests: {guests}</Text>
    </Section>
  )
}
```

### Color Coding

```tsx
<Text
  style={{
    color: attending === 'yes' ? '#059669' : '#dc2626',
  }}
>
  {attending === 'yes' ? 'Will attend ✓' : 'Cannot attend ✗'}
</Text>
```

### Responsive Layout

```tsx
const container = {
  margin: '0 auto',
  padding: '20px 0',
  width: '600px', // Desktop
  maxWidth: '100%', // Mobile
}
```

## Troubleshooting

**Styles not applying:**

- Ensure styles are inline, not in separate CSS
- Check style object syntax (camelCase)
- Test in multiple email clients

**Images not loading:**

- Use absolute URLs (not relative)
- Host images on CDN
- Provide alt text

**Layout issues:**

- Use tables for complex layouts
- Test in Outlook Desktop
- Keep width under 600px
