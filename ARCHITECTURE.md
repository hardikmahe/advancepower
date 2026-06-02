# APCPL Redesign - Architecture & Component Structure

## 1. PROJECT STRUCTURE OVERVIEW

```
apcpl-redesign/
├── client/
│   ├── public/
│   │   ├── images/
│   │   │   ├── logo.svg
│   │   │   ├── hero-bg.svg
│   │   │   ├── circuit-pattern.svg
│   │   │   └── client-logos/
│   │   └── fonts/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── Navigation.tsx
│   │   │   ├── sections/
│   │   │   │   ├── HeroSection.tsx
│   │   │   │   ├── ServicesSection.tsx
│   │   │   │   ├── KeySectorsSection.tsx
│   │   │   │   ├── AboutSection.tsx
│   │   │   │   ├── InfrastructureSection.tsx
│   │   │   │   ├── DispatchesSection.tsx
│   │   │   ├── ClientsSection.tsx
│   │   │   ├── StatisticsSection.tsx
│   │   │   ├── CertificationsSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Textarea.tsx
│   │   │   │   └── Badge.tsx
│   │   │   ├── animations/
│   │   │   │   ├── PowerFlowAnimation.tsx
│   │   │   │   ├── CircuitPattern.tsx
│   │   │   │   ├── EnergyGlow.tsx
│   │   │   │   ├── AnimatedCounter.tsx
│   │   │   │   └── ScrollReveal.tsx
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── SectorCard.tsx
│   │   │   ├── DirectorProfile.tsx
│   │   │   ├── InfrastructureCard.tsx
│   │   │   ├── DispatchCard.tsx
│   │   │   ├── ClientLogo.tsx
│   │   │   └── CertificationBadge.tsx
│   │   ├── pages/
│   │   │   └── Home.tsx
│   │   ├── lib/
│   │   │   ├── trpc.ts
│   │   │   └── utils.ts
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/
│   │   │   ├── useScrollReveal.ts
│   │   │   └── useIntersectionObserver.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   └── index.html
├── server/
│   ├── db.ts
│   ├── routers.ts
│   └── _core/
├── drizzle/
│   └── schema.ts
├── DESIGN_SYSTEM.md
├── ARCHITECTURE.md
└── todo.md
```

---

## 2. COMPONENT BREAKDOWN

### Layout Components

#### Header Component
**Purpose:** Main navigation and branding
**Props:**
- `sticky`: boolean (default: true)
- `onMenuClick`: callback for mobile menu

**Features:**
- Logo with company name
- Horizontal navigation menu
- Mobile hamburger menu
- Sticky positioning with shadow on scroll
- Smooth scroll behavior

#### Footer Component
**Purpose:** Company information and links
**Content:**
- Company address and contact info
- Quick links (Home, About, Products, etc.)
- Social media links
- Copyright information
- Newsletter signup (optional)

#### Navigation Component
**Purpose:** Reusable navigation menu
**Props:**
- `items`: NavItem[]
- `onItemClick`: callback
- `activeItem`: string

---

### Section Components

#### HeroSection
**Purpose:** Impactful landing section with visual identity
**Features:**
- Large headline: "Innovation In Power & Energy"
- Subheading with company value proposition
- Power flow animation background
- Circuit pattern overlay
- CTA button (Contact Us)
- Background image or gradient with glow effects
- Responsive layout (full width on mobile, split on desktop)

**Animation Elements:**
- Power flow lines animating left to right
- Glow pulse effect on accent elements
- Fade-in animation on page load

#### ServicesSection
**Purpose:** Showcase main products/services
**Structure:**
- Section title: "Our Products"
- 4-column grid (responsive to 2 on tablet, 1 on mobile)
- Service cards with:
  - Product image
  - Product name
  - Short description
  - "Learn More" link
  - Hover effect with lift and glow

**Services:**
1. Low Voltage Panels
2. Medium Voltage Panels
3. Rising Mains
4. Busduct

#### KeySectorsSection
**Purpose:** Display industry sectors served
**Structure:**
- Section title: "Key Sectors We Serve"
- Grid layout with sector badges/cards
- 6-column grid (responsive)
- Each sector card with:
  - Icon representing the sector
  - Sector name
  - Hover effect with color change and scale
  - Smooth transition

**Sectors:**
- Energy
- Materials
- Industrials
- Healthcare
- Utilities
- IT
- Real Estate
- Financial
- Consumers
- Communication
- Automobile

#### AboutSection
**Purpose:** Company history and values
**Structure:**
- Section title: "About Advance Power Controls"
- Company history paragraph (29 years, 15-20% growth)
- "Why Choose Us" subsection with 4 key points:
  - Attention to Details
  - Creativity
  - Experts Only
  - Pricing
- Company values grid:
  - Customer Centric Approach
  - Initiative
  - Commitment
  - Team Work
  - Continuous Improvement
- Director profiles with photos and bios
- ISO certifications display

#### InfrastructureSection
**Purpose:** Showcase manufacturing capabilities
**Structure:**
- Section title: "Our Infrastructure"
- 6 subsections with alternating image/text layout:
  1. Designing (with software screenshot)
  2. Fabrication (with machinery image)
  3. Painting (with powder coating details)
  4. Assembly (with assembly process)
  5. Wiring & Busbar (with technical details)
  6. Quality & Testing (with testing equipment)
- Each subsection includes:
  - Heading
  - Descriptive text
  - Related image
  - Technical details

#### DispatchesSection
**Purpose:** Display recent projects and deliveries
**Structure:**
- Section title: "Latest Dispatches"
- Timeline-style layout with date-based cards
- Cards showing:
  - Date (e.g., "FEB 26, 2025")
  - Project type/name
  - Description of delivery
  - Client name
- Chronological order (newest first)

**Sample Dispatches:**
- Meter Boards for DLF The Valley Garden
- Meter Boards for DLF Garden City Enclave
- Main L.T. Panel for DLF Summit Plaza

#### ClientsSection
**Purpose:** Showcase premium client base
**Structure:**
- Section title: "Our Clients"
- Introductory text about client relationships
- Client logos grid (6-8 columns, responsive)
- Testimonials section (optional)
- Hover effects on logos with scale and glow

**Major Clients:**
- DLF
- NTPC
- SAIL
- Indian Railways
- HAL
- DRDO
- Siemens
- L&T
- And 40+ more

#### StatisticsSection
**Purpose:** Display company metrics
**Structure:**
- 4-column grid (responsive)
- Each stat card with:
  - Large animated number
  - Label below
  - Optional icon
  - Subtle background color

**Statistics:**
- Happy Customers: 500+
- Total Projects: 1000+
- Certified Engineers: 50+
- Employees: 200+

#### CertificationsSection
**Purpose:** Display quality and compliance certifications
**Structure:**
- Section title: "Quality Assurance & Certifications"
- 3 certification badges with:
  - Certification logo/icon
  - Certification name (ISO 9001, ISO 14001, ISO 45001)
  - Brief description
  - Certification details

#### ContactSection
**Purpose:** Contact form and company information
**Structure:**
- Section title: "Get In Touch"
- Two-column layout (form on left, info on right):
  - Contact form with fields:
    - Full Name (required)
    - Email (required)
    - Website (optional)
    - Message (required)
    - Submit button
  - Company information:
    - Address: A-191, Sector 63, Noida
    - Email: info@apcpl.com, customercare@apcpl.com
    - Phone: 0120-3114270/71
  - Google Maps embed showing location
  - Trust elements (response time, availability)

---

### Reusable Components

#### Button
**Variants:**
- Primary (solid blue background)
- Secondary (outline style)
- Ghost (transparent)

**Sizes:**
- Small (sm)
- Medium (md)
- Large (lg)

**States:**
- Default
- Hover (with shadow and scale)
- Active/Pressed
- Disabled
- Loading (with spinner)

#### Card
**Features:**
- Flexible padding
- Customizable border radius
- Shadow elevation
- Hover effect (lift with increased shadow)
- Optional border

#### ServiceCard
**Props:**
- `image`: string (image URL)
- `title`: string
- `description`: string
- `link`: string

**Features:**
- Image at top
- Title and description
- "Learn More" link
- Hover animation (lift, glow)

#### SectorCard
**Props:**
- `icon`: React.ReactNode
- `name`: string
- `color`: string (optional)

**Features:**
- Icon display
- Sector name
- Hover effect (color change, scale)
- Smooth transition

#### DirectorProfile
**Props:**
- `name`: string
- `title`: string
- `bio`: string
- `image`: string (optional)
- `quote`: string

**Features:**
- Profile image (if available)
- Name and title
- Bio text
- Inspirational quote
- Clean card layout

#### InfrastructureCard
**Props:**
- `title`: string
- `description`: string
- `image`: string
- `details`: string[]
- `imagePosition`: 'left' | 'right'

**Features:**
- Alternating image/text layout
- Detailed description
- Bullet points for key details
- Responsive stacking

#### DispatchCard
**Props:**
- `date`: string
- `title`: string
- `description`: string
- `client`: string

**Features:**
- Date badge
- Title and description
- Client reference
- Timeline connector (visual)
- Hover effect

#### AnimatedCounter
**Props:**
- `target`: number
- `duration`: number (milliseconds)
- `suffix`: string (optional, e.g., "+")
- `prefix`: string (optional, e.g., "$")

**Features:**
- Smooth number animation from 0 to target
- Triggered on scroll into view
- Customizable duration and formatting

#### ScrollReveal
**Props:**
- `children`: React.ReactNode
- `delay`: number (milliseconds)
- `direction`: 'up' | 'down' | 'left' | 'right'

**Features:**
- Fade-in animation
- Directional slide animation
- Triggered on scroll into view
- Customizable delay

---

### Animation Components

#### PowerFlowAnimation
**Purpose:** Animated circuit lines with energy flow
**Features:**
- SVG-based animation
- Glowing line effect
- Continuous loop
- Responsive sizing
- Customizable colors and speed

#### CircuitPattern
**Purpose:** Subtle background pattern
**Features:**
- SVG pattern of circuit nodes and connections
- Low opacity overlay
- Responsive scaling
- Customizable colors

#### EnergyGlow
**Purpose:** Glow effect around elements
**Features:**
- Radial gradient glow
- Pulsing animation (optional)
- Customizable color and intensity
- Wrapper component

---

## 3. PAGE STRUCTURE

### Home Page (Single Page Application)

**Layout:**
```
Header (sticky)
├── HeroSection
├── ServicesSection
├── KeySectorsSection
├── AboutSection
├── InfrastructureSection
├── DispatchesSection
├── ClientsSection
├── StatisticsSection
├── CertificationsSection
├── ContactSection
└── Footer
```

**Scroll Behavior:**
- Smooth scroll to sections via navigation
- Lazy loading of images
- Intersection observer for animations
- Performance optimization for animations

---

## 4. DATA STRUCTURE

### Service Data
```typescript
interface Service {
  id: string;
  name: string;
  description: string;
  image: string;
  details: string[];
}
```

### Sector Data
```typescript
interface Sector {
  id: string;
  name: string;
  icon: string;
  color: string;
}
```

### Director Data
```typescript
interface Director {
  id: string;
  name: string;
  title: string;
  bio: string;
  image?: string;
  quote: string;
}
```

### Dispatch Data
```typescript
interface Dispatch {
  id: string;
  date: string;
  title: string;
  description: string;
  client: string;
}
```

### Client Data
```typescript
interface Client {
  id: string;
  name: string;
  logo: string;
  testimonial?: string;
}
```

### Statistics Data
```typescript
interface Statistic {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  icon?: string;
}
```

---

## 5. STYLING APPROACH

### Global Styles
- CSS variables for theme colors
- Tailwind CSS for utility-based styling
- Custom animations in index.css
- Responsive breakpoints defined in Tailwind config

### Component Styling
- Tailwind classes for layout and spacing
- CSS modules for component-specific styles (if needed)
- Inline styles for dynamic values
- Framer Motion for complex animations

### Dark Mode Support
- CSS variables that adapt to theme
- ThemeProvider context for theme switching
- Automatic color adaptation

---

## 6. PERFORMANCE CONSIDERATIONS

### Image Optimization
- Use WebP format with fallbacks
- Lazy loading for below-fold images
- Responsive images with srcset
- SVG for icons and patterns

### Animation Performance
- Use CSS transforms and opacity (GPU accelerated)
- Avoid animating layout properties
- Throttle scroll events
- Use requestAnimationFrame for custom animations

### Code Splitting
- Lazy load heavy components if needed
- Dynamic imports for optional features
- Tree shaking for unused code

### Caching Strategy
- Cache static assets with versioning
- Service worker for offline support (optional)
- Browser caching headers

---

## 7. ACCESSIBILITY FEATURES

### Semantic HTML
- Proper heading hierarchy (H1, H2, H3, etc.)
- Semantic landmarks (header, nav, main, footer)
- Form labels and ARIA attributes
- Alt text for all images

### Keyboard Navigation
- Tab order follows visual flow
- Focus indicators visible
- Skip links for navigation
- Keyboard accessible modals and dropdowns

### Color & Contrast
- WCAG AA contrast ratio (4.5:1 minimum)
- Color not sole means of information
- Focus indicators in complementary color

### Motion & Animation
- Respect prefers-reduced-motion
- Animations not essential to functionality
- No auto-playing videos or animations

---

## 8. RESPONSIVE DESIGN

### Mobile-First Approach
- Start with mobile layout
- Progressive enhancement for larger screens
- Flexible grid system
- Touch-friendly interactive elements (44px minimum)

### Breakpoints
- Mobile: 320px - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px - 1400px
- Large: 1401px+

### Responsive Images
- Different image sizes for different devices
- Picture element for art direction
- SVG for logos and icons

---

## 9. SEO OPTIMIZATION

### Meta Tags
- Descriptive title and meta description
- Open Graph tags for social sharing
- Structured data (Schema.org)
- Canonical URL

### Content Structure
- Semantic HTML with proper headings
- Descriptive alt text for images
- Internal linking strategy
- Mobile-friendly design

### Performance
- Fast page load (Core Web Vitals)
- Optimized images
- Minified CSS and JavaScript
- Gzip compression

---

## 10. DEVELOPMENT WORKFLOW

### Component Development
1. Create component file in appropriate directory
2. Define TypeScript interfaces for props
3. Implement component with Tailwind styling
4. Add animations using Framer Motion or CSS
5. Export component from index file
6. Write vitest tests

### Section Development
1. Create section component
2. Import and compose sub-components
3. Add data (hardcoded or from API)
4. Implement responsive layout
5. Add scroll animations
6. Test on multiple devices

### Integration
1. Add section to Home.tsx
2. Update navigation links
3. Test scroll behavior
4. Verify animations and interactions
5. Performance testing

---

## 11. TECH STACK SUMMARY

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend Framework | React 19 | UI component library |
| Styling | Tailwind CSS 4 | Utility-first CSS |
| Animations | Framer Motion | Complex animations |
| Icons | Lucide React | Consistent icon set |
| Form Handling | React Hook Form | Form state management |
| Type Safety | TypeScript | Static type checking |
| Backend | Express.js | Server framework |
| Database | MySQL/TiDB | Data persistence |
| API | tRPC | Type-safe API |
| Testing | Vitest | Unit testing |
| Build Tool | Vite | Fast build and dev server |

---

## 12. IMPLEMENTATION PRIORITY

### Phase 1 (Foundation)
- [ ] Header and Footer
- [ ] Hero Section
- [ ] Global styles and theme

### Phase 2 (Core Content)
- [ ] Services Section
- [ ] About Section
- [ ] Contact Section

### Phase 3 (Enhancement)
- [ ] Key Sectors Section
- [ ] Infrastructure Section
- [ ] Animations and micro-interactions

### Phase 4 (Polish)
- [ ] Dispatches Section
- [ ] Clients Section
- [ ] Statistics Section
- [ ] Certifications Section

### Phase 5 (Optimization)
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Accessibility audit
- [ ] Cross-browser testing
