# CNC's Auto Restorations

Website for CNC's Auto Restorations, a panel beating and vehicle refinishing workshop based in Kingsburgh, South Africa.

Live: [cncauto.vercel.app](https://cncauto.vercel.app)

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Resend (contact form email)
- Vercel (hosting + analytics)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Sends contact form submissions to Carlos |

Add to `.env.local` for local dev. Add to Vercel project settings for production.

## Structure

```
app/
  page.tsx          # Page composition
  layout.tsx        # Metadata, fonts, analytics
  globals.css       # Tailwind v4 config, theme tokens, animations
  api/contact/      # Contact form POST handler (Resend)
  sitemap.ts        # Auto-generated sitemap
  robots.ts         # robots.txt
  not-found.tsx     # 404 page

components/
  Navbar.tsx        # Sticky nav, mobile hamburger
  Hero.tsx          # Full-height hero with car SVG
  About.tsx         # Family business story
  Services.tsx      # Service cards
  Gallery.tsx       # Before/after photos
  QuoteStrip.tsx    # Red accent band
  WhyUs.tsx         # 4 value pillars
  Testimonials.tsx  # Customer reviews (replace placeholders with real ones)
  Location.tsx      # Map embed + address + directions
  Contact.tsx       # Form → Resend API
  Footer.tsx        # Dark footer
  WhatsAppButton.tsx # Floating WhatsApp CTA
  AnimateIn.tsx     # Scroll-triggered fade-in wrapper
```

## Pending

- Verify a domain in Resend (e.g. `cncauto.co.za`) to send contact form emails from a branded address to `cxavier@polka.co.za`
- Replace placeholder testimonials with real customer reviews
- Confirm workshop hours in `Location.tsx`
