# UBX South Brisbane 6 Week Training Camp - Landing Page

## Overview

This is a marketing landing page for UBX South Brisbane's 6 Week Training Camp fitness challenge. The application promotes a coach-led, community-powered fitness program combining boxing and strength training, starting October 27th, 2025. The site is designed to convert visitors into paid program sign-ups through compelling content, testimonials, and clear calls-to-action.

**Recent Changes (October 2025)**:
- Replaced all "Book Your Free Trial" messaging with paid program CTAs: "JOIN NOW", "LET'S GET STARTED", "IT STARTS NOW"
- Integrated UBX Training booking widget (iframe) for direct signup and payment
- Repositioned from free trial offering to paid $299 All-Inclusive program
- Added white chevron graphics to all primary CTAs, rotated 90 degrees (pointing downward)
- Removed arrow icons from CTA buttons for cleaner design
- Updated hero section with custom "TRAINING UBX CAMP" image title and glowing effect
- Updated pricing and stats messaging to reflect $299 pricing structure
- Added Brad Harrington Training Cycle video (YouTube ID: I1h1NW7zU60) to Training Phases section
- Simplified Fight Night section by removing celebration image and three stat cards
- Implemented sticky pricing assurance bar ($299 all-inclusive messaging, Dec 8th rollover details)
- Added dual-path post-booking flow with two CTA buttons ("Just signed up" and "Have questions")
- Created welcome modal with Calendly induction booking and Training Camp app download links
- Created questions modal with Calendly consultation booking for prospects needing more information
- Integrated Meta Pixel (Facebook Pixel) tracking for conversion tracking and ad optimization
- Refined booking section mobile responsiveness with improved heading sizing and chevron spacing

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool and development server.

**Routing**: Wouter library for lightweight client-side routing. Currently implements a simple two-route structure (Home and NotFound pages).

**UI Component Library**: Shadcn/ui (New York style variant) built on Radix UI primitives. Provides accessible, customizable components with consistent styling through Tailwind CSS.

**State Management**: TanStack Query (React Query) v5 for server state management. Currently configured with conservative defaults (no auto-refetching, infinite stale time) suitable for a static marketing site.

**Styling Approach**: 
- Tailwind CSS with custom design tokens defined in CSS variables
- Custom color palette based on fitness brand aesthetics (deep blacks, vibrant accent colors)
- Typography system using Figtree font family
- Design guidelines document (`design_guidelines.md`) establishes brand consistency inspired by premium fitness brands

**Component Structure**: Page is composed of discrete section components (Hero, VideoSection, WhatIsUBX, TrainingCampOverview, etc.) arranged in a single-page layout. Each section is self-contained with its own styling and content.

**Responsive Design Implementation**: Comprehensive mobile-first responsive optimization across all sections:
- Consistent section spacing pattern: py-12 sm:py-16 lg:py-20
- Typography scaling: text-3xl sm:text-4xl lg:text-5xl for headings, with body text scaling from text-base to text-xl
- Grid layouts: Mobile-first stacking with breakpoints at sm (640px) for 2 columns, lg (1024px) for 3 columns
- Responsive padding and spacing: Tighter on mobile (p-3, gap-2) expanding on larger screens (p-4, gap-4)
- Text overflow prevention: break-words and hyphens-auto classes for long text content in constrained spaces
- Recent optimization (October 2025): Fixed text overflow in FightNightSection stat cards by implementing responsive text sizing and spacing

### Backend Architecture

**Server Framework**: Express.js with TypeScript running in ESM mode.

**Architecture Pattern**: Minimal RESTful API setup. Routes are registered in `server/routes.ts` but currently no endpoints are implemented - the application is purely frontend-focused at this stage.

**Request Logging**: Custom middleware logs all API requests with timing information, though no API routes currently exist.

**Development vs Production**: 
- Development mode uses Vite middleware for HMR and dev tooling
- Production mode serves static built files
- Replit-specific plugins enabled only in development

**Storage Layer**: Abstract storage interface defined (`IStorage`) with in-memory implementation (`MemStorage`). Includes basic user CRUD operations but not currently utilized. Designed to be swappable with database implementation.

### Data Storage

**Database Setup**: Drizzle ORM configured for PostgreSQL via Neon serverless driver.

**Schema**: Minimal user table defined in `shared/schema.ts` with id, username, and password fields. Includes Zod validation schemas via drizzle-zod.

**Migration Strategy**: Drizzle Kit configured to output migrations to `./migrations` directory with push command available (`npm run db:push`).

**Current State**: Database schema defined but not actively used by the application. The landing page is content-focused and doesn't require database interactions at this stage.

### Session Management

**Library**: express-session with connect-pg-simple for PostgreSQL session storage (dependency present but not configured in code).

**Current State**: Not implemented - no authentication or user sessions required for the marketing landing page.

## External Dependencies

### Third-Party Services

**Meta Pixel (Facebook Pixel)**: Integrated via `react-facebook-pixel` package for conversion tracking and ad campaign optimization. Pixel ID stored in `VITE_META_PIXEL_ID` environment variable. Implementation includes:
- Global initialization in `App.tsx` with automatic PageView tracking
- Route-based page view tracking via `RouteTracker` component
- Event tracking on key conversion actions:
  - `InitiateCheckout`: Fired when users click CTA buttons (Hero, Pricing, CTA sections)
  - `CompleteRegistration`: Fired when users click "I just signed up! What's next?" button with value: $299 AUD
  - `Contact`: Fired when users click "I have questions" button
- TypeScript window interface declaration for fbq function

**Calendly Integration**: Fully integrated live booking widget in `CalendlyBooking.tsx`. Widget loads asynchronously via external script (https://assets.calendly.com/assets/external/widget.js) and connects to UBX Southbank Calendly account (https://calendly.com/ubxsouthbank/new-meeting). Configured with brand green accent color (#6fcc40) and responsive design (320px minimum width, 700px height). Includes fallback contact information (phone: +61 450 092 135, email: southbank@ubxtraining.com.au).

**YouTube Embeds**: 
- Main video section embeds YouTube video (ID: 39Itz0BQ9OI) showcasing UBX workouts
- Training Phases section embeds Brad Harrington video (ID: I1h1NW7zU60) explaining the UBX Training Cycle methodology with responsive 16:9 aspect ratio wrapper

**Google Maps**: Location section includes link to Google Maps for gym address (38 Hope St, South Brisbane QLD 4101, Australia).

**Social Media**: Links to Instagram and Facebook (URLs not yet specified in code).

### Assets and Media

**Image Storage**: Static images stored in `attached_assets` directory and imported directly into components. Includes:
- UBX logo
- Hero image
- Gym photos
- Training exercise images
- Prize/Bali retreat images
- Icon graphics

**Font Loading**: Figtree font family loaded from Google Fonts CDN.

### Development Tools

**Replit Integrations**: 
- `@replit/vite-plugin-runtime-error-modal` for error overlay
- `@replit/vite-plugin-cartographer` for dev tooling
- `@replit/vite-plugin-dev-banner` for development banner

**Build Tools**:
- Vite for frontend bundling and dev server
- esbuild for server-side bundling
- PostCSS with Tailwind CSS and Autoprefixer

### Database Provider

**Neon**: PostgreSQL database via `@neondatabase/serverless` driver for edge-compatible connections. Connection URL expected in `DATABASE_URL` environment variable.