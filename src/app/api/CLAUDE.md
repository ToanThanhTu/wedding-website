# API Routes

## Overview

Server-side API endpoints using Next.js Route Handlers (App Router).

## Endpoints

### POST `/api/rsvp`

Handle RSVP form submissions and send email notifications.

**File:** `rsvp/route.ts`

**Request:**

```json
{
  "name": "John Doe",
  "attending": "yes" | "no",
  "guests": 0-10,
  "notes": "Optional message (max 500 chars)"
}
```

**Response (Success - 200):**

```json
{
  "success": true,
  "data": {
    "id": "email_id_from_resend"
  }
}
```

**Response (Error - 400/500):**

```json
{
  "error": "Error message"
}
```

**Environment Variables:**

- `RESEND_API_KEY` - API key from resend.com
- `WEDDING_EMAIL` - Email to receive notifications

## Implementation Pattern

```ts
// route.ts
export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate
    if (!body.name || !body.attending) {
      return NextResponse.json({error: 'Missing fields'}, {status: 400})
    }

    // Process
    const result = await processData(body)

    return NextResponse.json({success: true, data: result}, {status: 200})
  } catch (error) {
    console.error(error)
    return NextResponse.json({error: 'Internal error'}, {status: 500})
  }
}
```

## Email Service (Resend)

### Setup

```ts
import {Resend} from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
```

### Sending Email

```ts
const {data, error} = await resend.emails.send({
  from: 'RSVP <onboarding@resend.dev>',
  to: [process.env.WEDDING_EMAIL],
  subject: 'New RSVP',
  react: EmailComponent({...props}),
})
```

### Testing

Use `onboarding@resend.dev` for testing. For production, verify your domain in Resend dashboard.

## Error Handling

Always catch errors and return appropriate status codes:

```ts
try {
  // Operation
} catch (error) {
  console.error('API error:', error) // Log for debugging
  return NextResponse.json({error: 'User-friendly message'}, {status: 500})
}
```

## Security

- **API Keys:** Never expose in client code
- **Validation:** Validate all inputs server-side
- **Rate Limiting:** Consider adding (not implemented)
- **CORS:** Next.js handles automatically
- **CSRF:** Built-in protection

## Adding New Routes

1. Create directory: `app/api/endpoint/`
2. Add `route.ts` file
3. Export HTTP method functions (GET, POST, etc.)
4. Add validation and error handling
5. Update this documentation

## Best Practices

1. **Type Safety:** Use TypeScript for request/response types
2. **Validation:** Never trust client data
3. **Error Logging:** Log errors for debugging
4. **Status Codes:** Use appropriate HTTP status codes
5. **Documentation:** Add JSDoc comments

## Troubleshooting

**Module resolution errors:**

- Check path aliases in `tsconfig.json`
- Restart dev server after changes

**Email not sending:**

- Verify `RESEND_API_KEY` in `.env.local`
- Check Resend dashboard for logs
- Test with `onboarding@resend.dev` sender

**CORS issues:**

- Next.js handles CORS automatically
- If needed, add headers in middleware
