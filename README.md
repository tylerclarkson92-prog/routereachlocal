# RouteReach Local

Shared postcard advertising for local businesses. A Next.js landing page for a direct-mail advertising business that helps small businesses split the cost of postcard campaigns mailed to targeted homeowner routes.

---

## Local Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Steps

1. **Clone or copy this project** to your local machine.

2. **Install dependencies:**
   ```bash
   cd routereach-local
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   Edit `.env.local` if needed. For local development, the defaults work out of the box — no paid services required.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in your browser:**
   [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
routereach-local/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, metadata
│   │   ├── page.tsx            # Main page (assembles all sections)
│   │   ├── globals.css         # Tailwind base styles
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts    # Contact form API route (mock + future integrations)
│   └── components/
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── PostcardMockup.tsx  # Visual HTML/CSS postcard mockup
│       ├── WhatThisIs.tsx
│       ├── HowItWorks.tsx
│       ├── Benefits.tsx
│       ├── WhoItsFor.tsx
│       ├── UpcomingMailer.tsx
│       ├── QRTracking.tsx
│       ├── FAQ.tsx
│       ├── ContactForm.tsx     # Tally embed — replace placeholder URL after setup
│       └── Footer.tsx
├── .env.local.example          # Environment variable template
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## Contact Form Setup With Tally

The contact form uses [Tally](https://tally.so) as the form backend. Tally handles submissions, email notifications, and Google Sheets syncing — no server-side code required.

### Setup Steps

1. **Create a free Tally account** at [tally.so](https://tally.so).
2. **Create a new form** for RouteReach Local.
3. **Add the following fields to your Tally form:**

   **Required fields:**
   - Name
   - Business Name
   - Business Category (dropdown or short text)
   - Email
   - Checkbox: "I understand this is advertising exposure and does not guarantee sales or ROI."

   **Optional fields:**
   - Phone
   - Website
   - Business Service Area — helper text: "Tell us where your business serves customers. This does not select the mailing route."
   - Message

4. **Turn on email notifications** in Tally (Integrations → Email) so submissions go to your personal email.
5. **Connect to Google Sheets** (Integrations → Google Sheets) so each submission creates a new row automatically.
6. **Copy the Tally embed URL** from the Share menu → Embed → copy the `src` URL.
7. **Replace the placeholder** in `src/components/ContactForm.tsx`:
   ```
   src="https://tally.so/embed/YOUR_FORM_ID?alignLeft=1&hideTitle=1&transparentBackground=1"
   ```
   Replace `YOUR_FORM_ID` with your actual Tally form ID.
8. **Test the form** on the live Vercel site after deploying.

---

### Suggested Google Sheet CRM Columns

| Column | Notes |
|---|---|
| Submission Date | Auto-filled by Tally |
| Lead Status | New / Contacted / Interested / Waiting on Payment / Paid / Materials Needed / Proof Sent / Approved / Not a Fit / Lost |
| Name | |
| Business Name | |
| Business Category | |
| Email | |
| Phone | |
| Website | |
| Business Service Area | |
| Message | |
| Category Available? | Fill in manually after reviewing |
| Follow-Up Date | |
| Quoted Price | |
| Payment Status | |
| Ad Materials Received? | |
| Proof Approved? | |
| Notes | |

---

## Deployment

This project is a standard Next.js application and can be deployed to any of the following platforms with minimal configuration.

### Vercel (recommended for Next.js)

1. Push your code to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel auto-detects Next.js — no build configuration needed.
4. Add environment variables from `.env.local.example` in the Vercel dashboard under **Settings → Environment Variables**.
5. Deploy.

### Netlify

1. Push your code to a Git repository.
2. Go to [netlify.com](https://netlify.com) and connect the repository.
3. Set the build command to `npm run build` and publish directory to `.next`.
4. Install the [Netlify Next.js plugin](https://github.com/netlify/netlify-plugin-nextjs) for full App Router support.
5. Add environment variables in the Netlify dashboard.
6. Deploy.

### Cloudflare Pages

1. Push your code to a Git repository.
2. Go to Cloudflare Pages and connect the repository.
3. Set the build command to `npm run build` and output directory to `.next`.
4. Use the `@cloudflare/next-on-pages` adapter for full Next.js compatibility:
   ```bash
   npm install --save-dev @cloudflare/next-on-pages
   ```
5. Add environment variables in the Cloudflare Pages dashboard.
6. Deploy.

### Custom Domain

After deploying to any platform above, point your domain's DNS to the platform's provided address. Each platform has step-by-step domain setup guides in their documentation.

---

## Future Features

The codebase is structured to make these additions straightforward:

- [ ] Live domain deployment
- [ ] Email sending (Resend or SendGrid)
- [ ] CRM or Google Sheets lead capture
- [ ] Upcoming mailer listings with dynamic data
- [ ] Category availability checker
- [ ] Payment links (Stripe, Square)
- [ ] QR tracking dashboard
- [ ] Advertiser landing pages
- [ ] Case studies section
- [ ] Blog or resources page
- [ ] Admin dashboard
- [ ] Database (PostgreSQL with Prisma or Supabase)
- [ ] Authentication (NextAuth.js)

---

## Tech Stack

- [Next.js 15](https://nextjs.org/) — React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling
