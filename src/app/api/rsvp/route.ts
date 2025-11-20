import {Resend} from 'resend'
import {NextResponse} from 'next/server'
import RSVPEmail from '@emails/RSVPEmail'

/** Resend API client instance */
const resend = new Resend(process.env.RESEND_API_KEY)

/**
 * POST /api/rsvp - Handle RSVP form submissions
 *
 * Validates form data and sends email notification via Resend.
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
 *     name: 'John Doe',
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
    const {name, guests, attending, notes} = body

    // Validate required fields
    if (!name || !attending) {
      return NextResponse.json({error: 'Missing required fields'}, {status: 400})
    }

    // Send email using Resend
    const {data, error} = await resend.emails.send({
      from: 'RSVP <onboarding@resend.dev>', // Replace with your verified domain
      to: [process.env.WEDDING_EMAIL || 'your-email@example.com'], // Your email
      subject: `RSVP: ${name} - ${attending === 'yes' ? 'Attending' : 'Not Attending'}`,
      react: RSVPEmail({name, guests, attending, notes}),
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({error: 'Failed to send email'}, {status: 500})
    }

    return NextResponse.json({success: true, data}, {status: 200})
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({error: 'Internal server error'}, {status: 500})
  }
}
