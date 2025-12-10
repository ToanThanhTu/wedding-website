# Email Templates

## RSVPEmail (`RSVPEmail.tsx`)

React Email template for RSVP notifications.

### Props

```ts
interface RSVPEmailProps {
  name: string
  guests?: number
  attending: 'yes' | 'no'
  notes?: string
}
```

### Features

- Color-coded status: green (attending) / red (not attending)
- Conditional guest count (only shown if attending)
- Notes section (if provided)
- Professional layout with header/dividers/footer
- Footer: "Trevor & Catharine Wedding"

### Structure

```tsx
<Html>
  <Head />
  <Body style={main}>
    <Container>
      <Heading>New RSVP</Heading>
      <Section>Guest: {name}</Section>
      <Section>Status: {attending}</Section>
      {attending === 'yes' && <Section>Guests: {guests}</Section>}
      {notes && <Section>Notes: {notes}</Section>}
      <Hr />
      <Text>Footer</Text>
    </Container>
  </Body>
</Html>
```

### Styling

All styles must be inline objects (no CSS classes):

```ts
const main = {
  backgroundColor: '#f6f9fc',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
}
```

### Colors

- Attending (yes): `#059669` (green)
- Not attending (no): `#dc2626` (red)
- Text: `#333` / `#666`
- Border: `#e6ebf1`

---

**Last Updated:** 2025-12-10
