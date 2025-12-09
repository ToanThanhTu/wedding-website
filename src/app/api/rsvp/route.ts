import {Resend} from 'resend'
import {NextResponse} from 'next/server'
import RSVPEmail from '@emails/RSVPEmail'
import {appendRSVP} from '@components/lib/googleSheets'

/** Resend API client instance */
const resend = new Resend(process.env.RESEND_API_KEY)

/**
 * POST /api/rsvp - Handle RSVP form submissions
 *
 * Validates form data, sends email notification via Resend, and saves to Google Sheets.
 *
 * @param request - Request object containing RSVP form data
 * @returns JSON response with success/error status
 *
 * @example
 * ```ts
 * const response = await fetch('/api/rsvp', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     fullName: 'John Doe',
 *     attending: 'yes',
 *     guests: 2,
 *     notes: 'Dietary requirements...'
 *   })
 * })
 * ```
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {fullName, guests, attending, notes} = body

    // Validate required fields
    if (!attending) {
      return NextResponse.json({error: 'Missing required fields'}, {status: 400})
    }

    // Default fullName to 'N/A' if not provided
    const name = fullName || 'N/A'
    // Default guests to 1 if not provided
    const guestCount = guests || 1

    // Send email using Resend
    const {data, error} = await resend.emails.send({
      from: 'RSVP <onboarding@resend.dev>', // Replace with your verified domain
      to: [process.env.WEDDING_EMAIL || 'your-email@example.com'], // Your email
      subject: `RSVP: ${name} - ${attending === 'yes' ? 'Attending' : 'Not Attending'}`,
      react: RSVPEmail({name, guests: guestCount, attending, notes}),
    })

    if (error) {
      // eslint-disable-next-line no-console
      console.error('Resend error:', error)
      return NextResponse.json({error: 'Failed to send email'}, {status: 500})
    }

    // Save to Google Sheets
    try {
      await appendRSVP({
        fullName: name,
        guestCount,
        isAttending: attending === 'yes',
        notesOrWishes: notes || '',
      })
    } catch (sheetError) {
      // eslint-disable-next-line no-console
      console.error('Google Sheets error:', sheetError)
      // Don't fail the request if Google Sheets fails - email was sent successfully
    }

    return NextResponse.json({success: true, data}, {status: 200})
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('API error:', error)
    return NextResponse.json({error: 'Internal server error'}, {status: 500})
  }
}
