import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/contact
 *
 * Handles contact form submissions from the RouteReach Local landing page.
 *
 * Current behavior (development):
 *   - Validates required fields server-side
 *   - Logs submission data to the console
 *   - Returns a mock success response
 *
 * ─────────────────────────────────────────────────────────────
 * FUTURE INTEGRATION POINTS — search for comments below
 * ─────────────────────────────────────────────────────────────
 *
 * 1. EMAIL SENDING
 *    Add RESEND_API_KEY or SENDGRID_API_KEY to .env.local
 *    Install: npm install resend
 *    or:      npm install @sendgrid/mail
 *
 * 2. CRM INTEGRATION
 *    Add CONTACT_CRM_API_KEY and CONTACT_CRM_ENDPOINT to .env.local
 *    POST the lead data to your CRM's REST API
 *
 * 3. GOOGLE SHEETS
 *    Add GOOGLE_SHEETS_ID and service account credentials to .env.local
 *    Install: npm install googleapis
 *
 * 4. SLACK NOTIFICATION
 *    Add SLACK_WEBHOOK_URL to .env.local
 *    POST a message to your incoming webhook URL
 */

interface ContactPayload {
  name: string
  businessName: string
  businessCategory: string
  email: string
  phone?: string
  website?: string
  serviceArea?: string
  message?: string
  disclaimer: boolean
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactPayload = await request.json()

    // ── Server-side validation ──────────────────────────────────
    const { name, businessName, businessCategory, email, disclaimer } = body

    if (!name?.trim() || !businessName?.trim() || !businessCategory?.trim() || !email?.trim()) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields.' },
        { status: 400 }
      )
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email address.' },
        { status: 400 }
      )
    }

    if (!disclaimer) {
      return NextResponse.json(
        { success: false, message: 'Disclaimer must be acknowledged.' },
        { status: 400 }
      )
    }

    // ── DEVELOPMENT: Log to console ─────────────────────────────
    console.log('─── RouteReach Local: New Contact Submission ───')
    console.log('Submitted at:    ', new Date().toISOString())
    console.log('Name:            ', name)
    console.log('Business:        ', businessName)
    console.log('Category:        ', businessCategory)
    console.log('Email:           ', email)
    console.log('Phone:           ', body.phone || '(not provided)')
    console.log('Website:         ', body.website || '(not provided)')
    console.log('Service Area:    ', body.serviceArea || '(not provided)')
    console.log('Message:         ', body.message || '(none)')
    console.log('Disclaimer ack:  ', disclaimer)
    console.log('────────────────────────────────────────────────')

    // ── FUTURE: Email sending via Resend ────────────────────────
    // import { Resend } from 'resend'
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'RouteReach Local <noreply@routereachlocal.com>',
    //   to: [process.env.CONTACT_EMAIL!],
    //   subject: `New advertiser interest: ${businessName} (${businessCategory})`,
    //   html: `
    //     <h2>New RouteReach Local inquiry</h2>
    //     <p><strong>Name:</strong> ${name}</p>
    //     <p><strong>Business:</strong> ${businessName}</p>
    //     <p><strong>Category:</strong> ${businessCategory}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Phone:</strong> ${body.phone || 'N/A'}</p>
    //     <p><strong>Service Area:</strong> ${body.serviceArea || 'N/A'}</p>
    //     <p><strong>Message:</strong> ${body.message || 'N/A'}</p>
    //   `,
    // })

    // ── FUTURE: CRM lead creation ───────────────────────────────
    // await fetch(process.env.CONTACT_CRM_ENDPOINT!, {
    //   method: 'POST',
    //   headers: {
    //     Authorization: `Bearer ${process.env.CONTACT_CRM_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ name, email, company: businessName, category: businessCategory }),
    // })

    // ── FUTURE: Google Sheets row append ────────────────────────
    // const { google } = await import('googleapis')
    // const auth = new google.auth.GoogleAuth({ credentials: JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY!), scopes: ['https://www.googleapis.com/auth/spreadsheets'] })
    // const sheets = google.sheets({ version: 'v4', auth })
    // await sheets.spreadsheets.values.append({
    //   spreadsheetId: process.env.GOOGLE_SHEETS_ID,
    //   range: 'Sheet1!A1',
    //   valueInputOption: 'USER_ENTERED',
    //   requestBody: { values: [[new Date().toISOString(), name, businessName, businessCategory, email, body.phone, body.website, body.serviceArea, body.message]] },
    // })

    // ── FUTURE: Slack notification ──────────────────────────────
    // await fetch(process.env.SLACK_WEBHOOK_URL!, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ text: `New RouteReach lead: *${name}* — ${businessName} (${businessCategory}) — ${email}` }),
    // })

    return NextResponse.json(
      { success: true, message: 'Your request has been received. We will follow up shortly.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form API error:', error)
    return NextResponse.json(
      { success: false, message: 'Server error. Please try again later.' },
      { status: 500 }
    )
  }
}
