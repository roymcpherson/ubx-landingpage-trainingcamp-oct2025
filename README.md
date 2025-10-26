# UBX South Brisbane - 6 Week Training Camp Landing Page

A high-converting landing page for UBX South Brisbane's 6 Week Training Camp fitness challenge. This marketing site promotes a coach-led, community-powered fitness program combining boxing and strength training.

![UBX Training Camp](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Vite](https://img.shields.io/badge/Vite-Latest-purple)

## Overview

This landing page is designed to convert visitors into paid program sign-ups for the UBX South Brisbane 6 Week Training Camp. The campaign starts October 27th, 2025 and offers a $299 all-inclusive fitness challenge with a $4K+ Bali retreat prize.

**Key Features:**
- Single-page responsive design optimized for conversions
- Direct booking integration via UBX Training widget
- Dual-path post-booking flow (welcome modal + questions modal)
- Calendly integration for consultations and induction bookings
- Video content showcasing training methodology
- Social proof through testimonials and success metrics
- Analytics tracking via Meta Pixel and Google Analytics 4

## Live Demo

Visit the live site: [https://ubxtrainingsouthbrisbane.com.au/trainingcamp]

## Features

### Marketing & Conversion
- **Hero Section**: Eye-catching hero with custom "Training Camp" logo and compelling CTAs
- **Sticky Pricing Bar**: Persistent $299 all-inclusive messaging with rollover details
- **Video Demonstrations**: Embedded YouTube content showing UBX workouts and training methodology
- **Social Proof**: Testimonials, success stories, and transformation highlights
- **Clear Value Proposition**: Emphasized benefits including "Train Free Until Camp Starts"

### Booking & Engagement
- **Direct Booking Widget**: Integrated UBX Training iframe for seamless signup
- **Welcome Modal**: Post-booking flow with Calendly induction booking and app download links
- **Questions Modal**: Calendly consultation booking for prospects needing more information
- **Smooth Scrolling Navigation**: Anchored navigation for easy page exploration

### Analytics & Tracking
- **Meta Pixel Integration**: Facebook/Instagram ad conversion tracking with robust error handling
- **Google Analytics 4**: Comprehensive visitor behavior and traffic source tracking
- **Event Tracking**: Custom event tracking capabilities for button clicks and conversions

### Technical Features
- **Fully Responsive**: Mobile-first design with breakpoints for all screen sizes
- **SEO Optimized**: Proper meta tags, Open Graph tags, and semantic HTML
- **Performance Optimized**: Fast loading with optimized images and async script loading
- **Error Resilient**: Graceful fallbacks for third-party script failures

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety and developer experience
- **Vite** - Fast build tool and dev server
- **Wouter** - Lightweight routing
- **TanStack Query (React Query v5)** - Server state management
- **Shadcn/ui** - Accessible component library built on Radix UI
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Lucide React** - Icon library

### Backend
- **Express.js** - Node.js web framework
- **TypeScript** - Type-safe backend code
- **In-Memory Storage** - Fast, simple data persistence (no database required)

### Third-Party Integrations
- **Calendly** - Booking widget for consultations and inductions
- **YouTube** - Video embeds for training content
- **Meta Pixel** - Facebook/Instagram conversion tracking
- **Google Analytics 4** - Web analytics

### Development Tools
- **Drizzle ORM** - Type-safe database toolkit (available but not actively used)
- **Zod** - Schema validation
- **React Hook Form** - Form management
- **PostCSS** - CSS processing
- **ESBuild** - Fast JavaScript bundler

## Prerequisites

- Node.js 18+ 
- npm or yarn
- A Replit account (for deployment)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ubx-training-camp.git
cd ubx-training-camp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Add this to your Replit Secrets or create a `.env` file:

```env
# Google Analytics 4 Measurement ID
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Note: This application uses in-memory storage and does not require a database connection.

### 4. Update Meta Pixel ID

Edit `client/index.html` and replace the Meta Pixel ID with your own:

```html
<!-- Find this line in index.html -->
fbq('init', 'YOUR_PIXEL_ID_HERE');
```

### 5. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5000`

## Project Structure

```
├── client/                    # Frontend application
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── ui/          # Shadcn UI components
│   │   │   ├── HeroSection.tsx
│   │   │   ├── VideoSection.tsx
│   │   │   ├── PricingSection.tsx
│   │   │   └── ...
│   │   ├── pages/           # Page components
│   │   ├── lib/             # Utilities and helpers
│   │   │   ├── analytics.ts # Google Analytics integration
│   │   │   └── queryClient.ts
│   │   ├── hooks/           # Custom React hooks
│   │   │   └── use-analytics.tsx
│   │   ├── App.tsx          # Root component
│   │   └── main.tsx         # Entry point
│   ├── index.html           # HTML template
│   └── env.d.ts            # TypeScript environment types
│
├── server/                   # Backend application
│   ├── index.ts             # Express server
│   ├── routes.ts            # API routes
│   ├── storage.ts           # Storage interface
│   └── vite.ts              # Vite dev middleware
│
├── shared/                   # Shared types and schemas
│   └── schema.ts            # Database schemas and types
│
├── attached_assets/         # Static images and media
│   └── ...
│
├── tailwind.config.ts       # Tailwind configuration
├── vite.config.ts          # Vite configuration
├── package.json            # Dependencies
└── README.md              # This file
```

## Key Sections

### Hero Section
- Custom "Training UBX Camp" image title with glow effect
- Start date badge (October 27th, 2025)
- Primary CTA: "JOIN NOW" with green accent
- Secondary CTA: "Learn More" 
- Key stats: $299 pricing, Train Free offer, $4K+ Bali prize

### Training Camp Overview
- 6-week program breakdown
- Community-powered approach
- Boxing + strength training combination

### Video Content
- Main UBX workout showcase
- Brad Harrington Training Cycle methodology video

### Pricing Section
- $299 all-inclusive pricing
- "Train Free Until Camp Starts" offer
- December 8th rollover details (via sticky bar)

### Booking Flow
- Direct UBX Training widget integration
- Post-booking modal with two paths:
  - "Just signed up" → Welcome modal (Calendly induction + app download)
  - "Have questions" → Questions modal (Calendly consultation)

## Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 Measurement ID | Yes | `G-XXXXXXXXXX` |

**Note:** Environment variables for Vite frontend must be prefixed with `VITE_` to be accessible in the browser.

## Analytics & Tracking

### Google Analytics 4
- Automatic page view tracking
- Traffic source attribution
- User behavior metrics
- Custom event tracking available via `trackEvent()` function

### Meta Pixel
- Page view tracking
- Conversion events
- Retargeting audience building
- Facebook/Instagram ad optimization

### Custom Event Tracking

Track custom events in your components:

```typescript
import { trackEvent } from '@/lib/analytics';

// Track button clicks
trackEvent('click', 'cta', 'join_now_hero');

// Track form submissions
trackEvent('form_submit', 'booking', 'consultation_request');
```

## Deployment

### Deploy to Replit

1. Push your code to GitHub
2. Import the repository to Replit
3. Add environment variables in the Secrets tab
4. Click "Run" to start the application
5. Use the "Publish" button to deploy to production

### Build for Production

```bash
npm run build
```

This creates optimized production builds in:
- `dist/public` - Frontend static files
- `dist` - Backend server bundle

## Conversion Optimization Features

- **Sticky Pricing Assurance Bar**: Keeps pricing top-of-mind while scrolling
- **Multiple CTAs**: Strategic placement throughout the page
- **Social Proof**: Testimonials and success metrics
- **Urgency**: Start date and limited-time offer messaging
- **Trust Signals**: Professional imagery and video content
- **Mobile-First**: Optimized for mobile conversion
- **Fast Loading**: Optimized performance for better conversion rates

## Contributing

This is a private client project. If you're part of the team:

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add some amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is proprietary and confidential. © 2025 UBX South Brisbane. All rights reserved.

## Contact

For questions about the UBX Training Camp:
- Phone: +61 450 092 135
- Email: southbank@ubxtraining.com.au
- Address: 38 Hope St, South Brisbane QLD 4101, Australia

For technical questions about this codebase, contact the development team.

## Acknowledgments

- **UBX Training** - Brand and content
- **Shadcn/ui** - Component library
- **Replit** - Hosting and deployment platform
- **Calendly** - Booking integration

---

Built for UBX South Brisbane
