import * as React from 'react'
import {Html, Head, Body, Container, Section, Text, Heading, Hr} from '@react-email/components'

/**
 * Props for RSVP email template
 */
interface RSVPEmailProps {
  /** Guest name */
  name: string
  /** Number of additional guests (0-10) */
  guests?: number
  /** Attendance status */
  attending: 'yes' | 'no'
  /** Optional notes from guest */
  notes?: string
}

/**
 * RSVP email template component.
 * Renders a professional HTML email with guest RSVP details.
 *
 * @param props - RSVP data to display in email
 * @returns React Email HTML component
 *
 * @example
 * ```tsx
 * <RSVPEmail
 *   name="John Doe"
 *   attending="yes"
 *   guests={2}
 *   notes="Looking forward to it!"
 * />
 * ```
 */
export default function RSVPEmail({name, guests = 0, attending, notes}: RSVPEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>New RSVP Response</Heading>
          <Hr style={hr} />

          <Section style={section}>
            <Text style={label}>Name:</Text>
            <Text style={value}>{name}</Text>
          </Section>

          <Section style={section}>
            <Text style={label}>Attending:</Text>
            <Text style={{...value, color: attending === 'yes' ? '#059669' : '#dc2626'}}>
              {attending === 'yes' ? 'Yes, will attend ✓' : 'Cannot attend ✗'}
            </Text>
          </Section>

          {attending === 'yes' && (
            <Section style={section}>
              <Text style={label}>Number of Guests:</Text>
              <Text style={value}>{guests}</Text>
            </Section>
          )}

          {notes && (
            <Section style={section}>
              <Text style={label}>Notes:</Text>
              <Text style={value}>{notes}</Text>
            </Section>
          )}

          <Hr style={hr} />
          <Text style={footer}>Trevor & Catharine Wedding</Text>
        </Container>
      </Body>
    </Html>
  )
}

// Styles
const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
}

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
}

const h1 = {
  color: '#333',
  fontSize: '24px',
  fontWeight: 'bold',
  margin: '40px 0',
  padding: '0 40px',
}

const section = {
  padding: '0 40px',
  marginBottom: '16px',
}

const label = {
  fontSize: '14px',
  color: '#666',
  margin: '0 0 4px 0',
  fontWeight: '600',
}

const value = {
  fontSize: '16px',
  color: '#333',
  margin: '0 0 16px 0',
}

const hr = {
  borderColor: '#e6ebf1',
  margin: '20px 0',
}

const footer = {
  color: '#8898aa',
  fontSize: '12px',
  lineHeight: '16px',
  padding: '0 40px',
  textAlign: 'center' as const,
}
