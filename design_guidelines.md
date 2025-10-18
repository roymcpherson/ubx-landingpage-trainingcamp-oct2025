# UBX South Brisbane 6 Week Training Camp - Design Guidelines

## Design Approach
**Reference-Based Approach** drawing from UBX's established brand identity and premium fitness brands like Barry's Bootcamp, F45, and Peloton. The design should feel energetic, empowering, and results-driven while maintaining professional credibility.

## Core Design Principles
- **High Energy, High Impact**: Bold typography, dynamic imagery, and strategic use of vibrant accents
- **Results-Focused**: Showcase transformations, data, and tangible benefits prominently
- **Community-Powered**: Emphasize the human element with authentic photography and testimonials
- **Clarity and Urgency**: Clear hierarchy driving visitors toward booking action

## Color Palette

### Primary Colors
- **Deep Black**: 0 0% 8% - Primary text, headers, navigation background
- **Pure White**: 0 0% 100% - Backgrounds, reverse text, clean sections
- **Charcoal**: 0 0% 15% - Secondary backgrounds, cards, depth

### Accent Colors
- **Energy Red**: 0 85% 55% - Primary CTA buttons, key highlights, urgency indicators
- **Vibrant Orange**: 20 90% 60% - Secondary accents, achievement badges, progress indicators
- **Steel Gray**: 210 10% 45% - Supporting text, borders, subtle elements

### Utility Colors
- **Success Green**: 140 65% 45% - Success states, positive metrics
- **Warning Amber**: 40 95% 50% - Limited time offers, attention grabbers

## Typography

### Font Stack
- **Primary**: Inter, system-ui, sans-serif (clean, modern, highly legible)
- **Accent/Display**: Montserrat, Impact, sans-serif (bold headlines, hero sections)

### Type Scale & Hierarchy
- **Hero Headline**: 4xl to 6xl (72-96px desktop), 800-900 weight, tight leading (0.95)
- **Section Headers**: 3xl to 4xl (48-60px), 700-800 weight
- **Subsection Headers**: xl to 2xl (24-36px), 600-700 weight
- **Body Text**: base to lg (16-18px), 400-500 weight, relaxed leading (1.6)
- **Supporting Text**: sm to base (14-16px), 400 weight
- **CTA Buttons**: base to lg (16-18px), 600-700 weight, uppercase tracking

## Layout System

### Spacing Primitives
Consistent use of Tailwind spacing units: **4, 6, 8, 12, 16, 20, 24, 32** for rhythm and harmony.
- Section padding: py-16 to py-32 (desktop), py-12 to py-20 (mobile)
- Content spacing: gap-8 to gap-16 between major elements
- Card padding: p-6 to p-8
- Button padding: px-8 py-4

### Container Widths
- Full-width hero/impact sections: w-full
- Content sections: max-w-7xl mx-auto px-6
- Text-heavy content: max-w-4xl mx-auto
- Feature grids: max-w-6xl mx-auto

### Grid Patterns
- Feature cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Two-column layouts: grid-cols-1 lg:grid-cols-2
- Stats/metrics: grid-cols-2 lg:grid-cols-4
- Always single column on mobile

## Component Library

### Navigation
- Fixed position on scroll, black background with subtle shadow
- Logo left, primary CTA ("Book Free Trial") right with Energy Red background
- Mobile: Hamburger menu, full-screen overlay with large touch targets

### Hero Section
- Full-width, 85vh height with bold background image
- Overlayed dark gradient (bottom to top, 60% to 20% opacity) for text legibility
- Centered content: Ultra-bold headline, supporting tagline, dual CTAs
- Primary CTA: Energy Red solid button ("Book Your Free Trial")
- Secondary CTA: White outline button with backdrop blur ("Learn More")

### Section Patterns

**What is UBX**: Clean 2-column layout with imagery left, numbered step-by-step process right

**Training Camp Overview**: Dark background section with white text, centered content, icon-based benefits grid

**Three Pillars**: Large visual representation with Training/Nutrition/Mindset in equal-width columns, icons, and descriptions

**Training Phases Timeline**: Horizontal progression showing Base → Strength → Power with week indicators, exercise examples, and phase-specific colors

**Weekly Focuses**: Accordion-style expandable weeks or horizontal scroll cards showing WK00-WK07 progression

**Benchmarks**: Three large cards (Anaerobic/Muscular/Power) with exercise images, equipment needed, and goal metrics

**Pricing**: Single prominent card centered, Energy Red accent border, itemized inclusions with checkmarks, bold pricing display

**Social Proof**: Masonry or grid layout of before/after images, text testimonials overlaid on semi-transparent cards, star ratings

**Calendly Integration**: Embedded iframe in clean white section with supporting text above, "Choose Your Time" header

### Buttons & CTAs
- Primary: Energy Red background, white text, px-8 py-4, rounded-lg, bold weight, subtle hover lift
- Secondary: White outline (2px), white text, backdrop blur on images, rounded-lg
- Tertiary: Text-only with arrow icon, underline on hover
- All CTAs: Clear action verbs ("Book Free Trial", "Start Your Journey", "Join Training Camp")

### Cards
- White background on light sections, Charcoal on dark sections
- Rounded corners (rounded-xl)
- Subtle shadow (shadow-lg)
- Padding: p-6 to p-8
- Hover: subtle scale transform (hover:scale-105) and shadow increase

### Imagery Guidelines
- High-energy action shots: boxing, strength training, community celebrations
- Authentic, diverse representation of members
- Professional quality but not overly polished - real people, real results
- Before/after transformations: side-by-side format, consistent backgrounds

## Images

### Hero Section
**Large hero image**: Dynamic action shot of member hitting boxing bag mid-punch, high energy, slightly desaturated with warm color grade. Alternative: Group training session showing community aspect. Image should fill viewport width, 85vh height.

### Section Images
- **What is UBX**: Clean gym interior showing boxing bags and coaching screens
- **Training Camp**: Grid of Training Camp events (Fight Night celebration, body scans, workshops)
- **Benchmarks**: Close-up action shots of each benchmark exercise (Ski-Erg, Row, Medicine Ball circuit)
- **Social Proof**: Authentic member transformation photos, testimonial portraits
- **UBX South Brisbane**: Exterior/interior of South Bank location, team photo of coaches

### Image Treatment
- Hero: Dark gradient overlay (rgba(0,0,0,0.4) to rgba(0,0,0,0.2))
- Section backgrounds: Parallax subtle effect on scroll
- Transformation photos: Clean white borders, consistent sizing
- Decorative elements: Abstract boxing glove silhouettes, energy lines as SVG patterns

## Accessibility
- Maintain 4.5:1 contrast ratio minimum for body text
- Energy Red CTAs meet WCAG AA against white backgrounds
- Focus states: 3px Energy Red outline with offset
- All images have descriptive alt text
- Calendly iframe has clear heading association

## Animations
Use sparingly for impact:
- Scroll-triggered fade-in for section headers (duration-700)
- Number counters for stats (members served, transformations achieved)
- Subtle parallax on hero image
- Hover states on cards and buttons only
- No distracting background animations

## Mobile Considerations
- Stack all multi-column layouts to single column
- Hero height: 70vh on mobile
- Touch-friendly button sizes (minimum 44x44px)
- Simplified navigation with mobile menu
- Calendly widget: full-width on mobile
- Reduce text sizes appropriately (hero: 2xl to 3xl)

## Brand Voice in Design
- **Bold and Confident**: Large typography, high contrast, decisive CTAs
- **Inclusive and Welcoming**: Diverse imagery, beginner-friendly language
- **Results-Oriented**: Data visualization, transformation showcases, specific metrics
- **Community-Driven**: Team photos, testimonials, group activity images