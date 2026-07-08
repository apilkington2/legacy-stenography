# Legacy Stenography

Marketing website for Legacy Stenography — a service that interviews parents
and grandparents and turns their life stories into a professionally bound
hardcover memoir book.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and hand-written
shadcn/ui-style components.

## Getting started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuring the contact form

The contact form POSTs to a Next.js API route (`app/api/contact/route.ts`)
that sends the message via [Resend](https://resend.com):

| Variable | Description |
| --- | --- |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) (free tier is fine). |
| `CONTACT_NOTIFY_EMAIL` | Inbox that contact form submissions get sent to. |
| `CONTACT_FROM_EMAIL` | Optional. Only works once a domain is verified in Resend — leave unset to send from the default `onboarding@resend.dev` test sender. |

Note: without a verified Resend domain, the test sender can only deliver to
the email address the Resend account was signed up with. Until
`RESEND_API_KEY`/`CONTACT_NOTIFY_EMAIL` are set, the form will show a
friendly "not configured yet" error instead of failing silently.

## Content still needed

Everything is currently placeholder content, ready to be swapped out:

- Real pricing for the three packages (`components/pricing.tsx`)
- Any testimonials, once available

## Deployment

This is a standard Next.js app — deploy by connecting the repo to
[Vercel](https://vercel.com) and setting `RESEND_API_KEY` and
`CONTACT_NOTIFY_EMAIL` (and optionally `CONTACT_FROM_EMAIL`) as environment
variables in the Vercel project settings (Production environment).
