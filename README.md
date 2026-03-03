# Paul Brunton Foundation India — Website

Official website for Paul Brunton Foundation India.

## Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS custom properties
- **Fonts**: Playfair Display (serif) + DM Sans (sans-serif)
- **Deployment**: Vercel (recommended) or Netlify

---

## Local Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About PB & the Foundation |
| `/teachings` | The Philosophic System |
| `/programs` | Programs & Study |
| `/research` | Research & Archives |
| `/publications` | Publications |
| `/events` | Events |
| `/collaborations` | Collaborations |
| `/donate` | Donate |
| `/announcement` | India Chapter Announcement |
| `/founders-message` | Founder's Message |
| `/contact` | Contact |
| `/legal/disclaimer` | Legal Disclaimer |
| `/legal/privacy-policy` | Privacy Policy |

---

## Deployment on Vercel (Free)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Vercel auto-detects Next.js — no config needed
6. Click **Deploy**

You'll get a free `.vercel.app` subdomain instantly.

**When you get your domain (pbfindia.org):**
- Go to your project on Vercel → Settings → Domains
- Add `pbfindia.org` and `www.pbfindia.org`
- Follow DNS instructions from Vercel

---

## Deployment on Netlify (Alternative)

1. Build: `npm run build`
2. Deploy the `.next` folder via Netlify CLI or drag-and-drop
3. Or connect your GitHub repo and set:
   - Build command: `npm run build`
   - Publish directory: `.next`

---

## Updating Content

All site content is centralized in **`lib/constants.ts`**:

- Contact emails
- Navigation links
- Footer links
- Teaching descriptions
- Program descriptions
- Ticker items

Update these once and changes reflect everywhere.

---

## Design Tokens

Defined in `styles/globals.css`:

```css
--charcoal: #1a1a18       /* Primary background */
--gold: #c9a84c            /* Primary accent */
--gold-warm: #e8c97a       /* Hover gold */
--sand: #f2ebe0            /* Primary text */
--text-dim: rgba(...)      /* Secondary text */
```

---

## To Do (Post-Launch)

- [ ] Add registered address to Footer and Contact page
- [ ] Add Razorpay/payment gateway to Donate page
- [ ] Fill effective dates in Privacy Policy and Disclaimer
- [ ] Add FCRA/12A/80G registration details when available
- [ ] Add real event dates as they are confirmed
- [ ] Consider adding a CMS (Sanity/Contentlayer) for events
- [ ] Add OG image for social sharing
