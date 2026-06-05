# Gaurang Jagtap Portfolio

A recruiter-focused portfolio built with Next.js, TypeScript, Tailwind CSS, and Motion.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Content

Professional history, skills, links, and case studies are maintained in
`src/data/portfolio.ts`. Project detail pages are generated from the stable
slugs in that file.

## Deployment

Deploy the repository to Vercel. Set `NEXT_PUBLIC_SITE_URL` to the production
origin so canonical, sitemap, and social metadata use the final domain.

### Contact form email delivery

The contact form posts to `/api/contact` and sends email through
[Resend](https://resend.com). Copy `.env.example` to `.env.local` for local
development, then configure the same variables in Vercel:

- `RESEND_API_KEY`: API key created in Resend.
- `CONTACT_TO_EMAIL`: inbox that receives recruiter enquiries.
- `CONTACT_FROM_EMAIL`: verified sender, such as
  `Gaurang Jagtap Portfolio <contact@your-domain.com>`.

For an initial test, Resend's `onboarding@resend.dev` sender can deliver only
to the email address associated with your Resend account. For this account,
that address is `gaurangjagtap05@gmail.com`. Verify a domain before sending to
a different recipient address in production.
