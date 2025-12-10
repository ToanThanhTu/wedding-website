# API Routes

## POST `/api/rsvp`

Handle RSVP form submissions with dual output (email + spreadsheet).

### Request

```json
{
  "fullName": "John Doe",
  "attending": "yes" | "no",
  "guests": 2,
  "notes": "Looking forward to it!"
}
```

### Response

```json
// Success (200)
{ "success": true, "data": { "id": "email_id" } }

// Error (400) - Missing attending field
{ "error": "Attending status is required" }

// Error (500) - Server error
{ "error": "Failed to send RSVP notification" }
```

### Flow

1. Validate `attending` field (required)
2. Default `fullName` to "N/A", `guests` to 1
3. Send email via Resend with RSVPEmail template
4. Append to Google Sheets (non-blocking, errors logged only)
5. Return success with email ID

### Environment Variables

```env
RESEND_API_KEY=re_xxxxx              # Resend API key
WEDDING_EMAIL=you@example.com        # Recipient email
GOOGLE_SHEETS_SPREADSHEET_ID=xxxxx   # Spreadsheet ID
GOOGLE_SHEETS_CLIENT_EMAIL=xxxxx     # Service account email
GOOGLE_SHEETS_PRIVATE_KEY=xxxxx      # Service account key (with \n)
```

### Google Sheets Integration

Uses `src/components/lib/googleSheets.ts`:

- Appends to sheet named "guests"
- Columns: Timestamp, fullName, guestCount, isAttending, notesOrWishes
- Authenticates via service account JWT

### Testing

Use Resend test sender: `onboarding@resend.dev`

---

**Last Updated:** 2025-12-10
