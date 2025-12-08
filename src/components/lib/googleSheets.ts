import {google} from 'googleapis'

const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_SHEETS_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  },
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
})

const sheets = google.sheets({version: 'v4', auth})

/**
 * Append RSVP data to Google Sheets
 * Columns: Timestamp, fullName, guestCount, isAttending, notesOrWishes
 */
export async function appendRSVP(data: {
  fullName: string
  guestCount: number
  isAttending: boolean
  notesOrWishes: string
}) {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID

  if (!spreadsheetId) {
    // eslint-disable-next-line no-console
    console.error('GOOGLE_SHEETS_SPREADSHEET_ID is not set')
    return
  }

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: 'guests!A:E',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [
        [
          new Date().toISOString(),
          data.fullName,
          data.guestCount,
          data.isAttending ? 'Yes' : 'No',
          data.notesOrWishes || '',
        ],
      ],
    },
  })
}
