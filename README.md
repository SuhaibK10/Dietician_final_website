# Nasreen Ara — Dietician Website

Award-winning dietician landing page built with Next.js 14, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

| Tool           | Purpose                          |
| -------------- | -------------------------------- |
| Next.js 14     | App Router, SSR, Image optimization |
| Tailwind CSS   | Utility-first styling            |
| Framer Motion  | Scroll animations, hover effects |
| Lucide React   | Icons (optional, for future use) |
| TypeScript     | Type safety                      |

## Project Structure

```
├── app/
│   ├── layout.tsx          ← Root layout, fonts, metadata
│   ├── page.tsx            ← Home page — composes all sections
│   └── globals.css         ← Tailwind + custom CSS (grain, glass, etc.)
│
├── components/
│   ├── Navbar.tsx           ← Fixed nav with mobile hamburger
│   ├── Hero.tsx             ← Full-screen hero with headshot + CTAs
│   ├── Marquee.tsx          ← Infinite scrolling services ticker with icons
│   ├── AwardShowcase.tsx    ← Kiran Bedi Award section with plaque image
│   ├── HealthCrisis.tsx     ← Urgency stats (Sweedle-inspired)
│   ├── About.tsx            ← Philosophy, bio, workshop photo
│   ├── Services.tsx         ← 8 service cards with food imagery
│   ├── Process.tsx          ← 4-step journey
│   ├── Testimonials.tsx     ← Client quotes
│   ├── Consultation.tsx     ← Online + Offline cards
│   ├── CTA.tsx              ← Final call to action
│   ├── Footer.tsx           ← Links + contact
│   ├── WhatsAppFloat.tsx    ← Floating WhatsApp button
│   ├── Particles.tsx        ← Ambient golden particle canvas
│   ├── ScrollProgress.tsx   ← Top scroll progress bar
│   └── ui/                  ← Reusable UI primitives
│       ├── Reveal.tsx       ← Framer Motion scroll reveal wrapper
│       ├── GlassCard.tsx    ← Glassmorphism card with hover
│       ├── Pill.tsx         ← Rounded badge/tag
│       ├── GradientText.tsx ← Gold gradient text span
│       ├── GoldButton.tsx   ← Primary/secondary CTA button
│       └── SectionHeader.tsx← Consistent section title block
│
├── lib/
│   └── constants.ts         ← ALL site content in one file
│
├── public/
│   └── images/
│       ├── headshot.webp     ← Nasreen Ara headshot
│       ├── workshop.webp     ← Client consultation photo
│       ├── award-plaque.jpg  ← Kiran Bedi Award plaque
│       └── award-ceremony.jpg← Award ceremony photo
│
└── Config files
    ├── tailwind.config.js   ← Theme colors, fonts, animations
    ├── next.config.js       ← Image domains
    └── tsconfig.json        ← TypeScript config
```

## How to Edit

### Change content
Edit `lib/constants.ts` — all text, services, testimonials, contact info lives there.

### Change theme colors
Edit `tailwind.config.js` → `theme.extend.colors`. The gold/bg/txt tokens cascade everywhere.

### Add a new section
1. Create `components/MySection.tsx`
2. Import and add it in `app/page.tsx`
3. That's it

### Change animations
Every animation uses Framer Motion through the `<Reveal>` wrapper.
Change `direction`, `delay`, or the `variants` in `components/ui/Reveal.tsx`.

### Change images
Drop new files into `public/images/` and update the `src` props in the relevant component.

## Deployment

```bash
npm run build    # generates optimized production build
npm run start    # serves locally

# Or deploy to Vercel:
npx vercel
```
