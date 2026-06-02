# APCPL Redesign - Project TODO

## Design System & Foundation
- [x] Define color palette (deep electric blue, graphite, white, energy glow accents)
- [x] Set up typography system (corporate/engineering aesthetic fonts)
- [x] Create Tailwind CSS configuration with custom theme
- [x] Design icon system (electrical/industrial theme)
- [x] Set up global styles and CSS variables

## Core Components
- [x] Navigation header with logo and menu
- [x] Footer with company info and links
- [x] Button components with hover effects
- [x] Card components for services/products
- [x] Animated counter component
- [x] Timeline component for dispatches

## Page Sections
- [x] Hero section with power flow animations and circuit patterns
- [x] Services/Products showcase (Low Voltage, Medium Voltage, Rising Mains, Busduct)
- [x] Key sectors interactive display with hover effects
- [x] About section (company history, mission, strategy, team, directors)
- [x] Infrastructure showcase (Designing, Fabrication, Painting, Assembly, Wiring, Testing)
- [x] Latest dispatches/projects timeline
- [x] Premium clients showcase with logos and testimonials
- [x] Statistics counter section with animations
- [x] ISO certifications display
- [x] Contact section (form, map, company details)

## Features & Interactions
- [x] Smooth scrolling and modern transitions
- [x] Micro-animations (hover effects, energy pulse, line draw, fade-in)
- [x] Responsive design (mobile-first, tablet, desktop)
- [x] Interactive key sectors with hover state changes
- [x] Animated numbers for statistics
- [x] Contact form with validation
- [x] Google Maps integration for location

## Content & SEO
- [x] Preserve all existing text and information
- [x] Implement semantic HTML structure
- [x] Add meta tags for SEO
- [x] Optimize performance and loading

## Testing & Deployment
- [x] Write vitest tests for components
- [x] Test responsive design across devices
- [x] Performance optimization
- [x] Create checkpoint for deployment

## Director Images & Client Logos
- [x] Upload director images to S3 and integrate into About section
- [x] Match Vinod Maheshwari image to Managing Director profile
- [x] Match Dinesh Chandra Gupta image to Chairman profile
- [x] Integrate client logos when provided
- [x] Download and integrate logos for all 16 clients (DLF, NTPC, SAIL, Indian Railways, HAL, DRDO, BEL, AAI, MES, IFFCO, GAIL, BSNL, Air Force, Navy, IOCL, HPCL)
- [x] Redesign About section with dynamic modern layout and seamless transitions
- [x] Preserve all original About content from apcpl.com
- [x] Add smooth section transitions throughout the website
- [x] Fix Google Maps JavaScript integration
- [x] Add ISO certificates (ISO 9001, ISO 14001, ISO 45001) with proper display
- [x] Fix navigation transitions between tabs/sections (smooth scrolling)
- [x] Fix all buttons (Get Started, Learn More, Request Custom Solution, Contact Us)
- [x] Redesign Infrastructure section - make it premium and dynamic (Alukaze-inspired)
- [x] Make website seamless with smooth transitions between all sections
- [x] Fix section flow order: Home → About Us → Products → Key Sectors → Infrastructure → Dispatches → Clients → Statistics → Certifications → Contact

## Spline Group-Inspired Scroll Animations
- [x] Create reusable ScrollAnimations component library (ZoomReveal, TextReveal, HorizontalSlide, FadeInStagger, SectionZoom, ProgressLine, ParallaxFloat)
- [x] Apply scroll-linked parallax zoom-out to HeroSection
- [x] Apply TextReveal + ZoomReveal to AboutSection
- [x] Apply FadeInStagger + ZoomReveal to ServicesSection
- [x] Apply TextReveal + FadeInStagger to KeySectorsSection
- [x] Apply TextReveal + HorizontalSlide to InfrastructureSection
- [x] Apply SectionZoom + HorizontalSlide to DispatchesSection
- [x] Apply SectionZoom + FadeInStagger to ClientsSection
- [x] Apply TextReveal + FadeInStagger to StatisticsSection
- [x] Apply SectionZoom + ZoomReveal to CertificationsSection
- [x] Apply TextReveal + HorizontalSlide to ContactSection
- [x] Add ProgressLine dividers between all sections in Home.tsx
- [x] Fix CSS @import ordering (Google Fonts + AdvancedAnimations moved to top)

## Scroll-Driven Background Color Transitions
- [x] Design section color palette (each section gets a distinct but harmonious background mood)
- [x] Build ScrollBackgroundTransition component using IntersectionObserver + CSS transitions
- [x] Integrate into Home.tsx as a full-page background layer
- [x] Ensure smooth blending between all 10 sections

## Seamless Scroll & Navigation Enhancements
- [x] Remove ProgressLine dividers between sections (seamless flow)
- [x] Add vertical scroll progress indicator on right edge
- [x] Animate header background color per active section
- [x] Add Gallery section (masonry grid + lightbox)
- [x] Add Careers section (job listings + application CTA)
- [x] Update navigation to include Gallery and Careers links
- [x] Add Gallery and Careers to ScrollBackgroundTransition color map

## Major Redesign Changes
- [x] Fix company name to "Advance Power Control Excellence" on hero
- [x] Replace sticky header with hamburger (3-dash) popup menu
- [x] Move Gallery to separate page (not on homepage), accessible from popup menu
- [x] Move Careers to separate page with full job application form (resume upload, sends to info@apcpl.com)
- [x] Fix leadership titles — both are Managing Directors
- [x] Implement full-page snap scroll transitions (sections fill viewport)
- [x] Remove all red lines between sections — seamless gradient merging
- [x] Fix text visibility/clarity over background colors
- [x] Fix About Us and Products button navigation
- [x] Make Key Sectors (Industry Expertise) compact with auto-sliding carousel

## Transition Fixes
- [x] Smooth out abrupt Hero-to-About section transition

## UI & Performance Fixes
- [x] Make About section background pure black to match Hero seamlessly
- [x] Wire Careers application form to send emails to info@apcpl.com via backend
- [x] Make Careers form a modal popup (only shows on Apply Now click)
- [x] Fix website lag/performance issues (Vanta mouse tracking disabled, rAF loop optimized, SectionZoom GPU-hinted)

## SMTP Email Integration
- [ ] Install nodemailer for SMTP email sending
- [ ] Request SMTP credentials from user (host, port, user, password)
- [ ] Create server-side email helper (sendEmail function)
- [ ] Integrate email sending into careers.submitApplication tRPC procedure
- [ ] Send formatted HTML email with applicant details and resume link to info@apcpl.com
- [ ] Write vitest test for email helper

## Content Updates from Brand Materials
- [x] Update company name to "Advance Power Controls Limited" throughout
- [x] Update hero section with correct company description and "ADVANCE" brand name
- [x] Add 8 milestones to About Us (1996, 1997, 2002, 2008, 2021, 2023, 2023, 2025)
- [x] Add "After Sales Service" to Core Values section
- [x] Add Cable Tray to Products list
- [x] Add UL Certification, CE Certification, Type Tested IEC 61439 to Certifications
- [x] Update company description with Sector-63 Noida plant and 15-20% growth rate

## Final Content Refinements
- [x] Expand Core Values to 8 total with a meaningful 8th value (Innovation & Excellence)
- [x] Fix milestone descriptions to match brand image (2025 cable trays, 2023 L.T. Panel Type Tested, 2023 HT panel Schneider, etc.)
- [x] Change "H.T. Panels" to "Medium Voltage Panel" in Products

## Light Theme Switch (White + Black/Red Text)
- [x] Update global CSS variables to white/light theme
- [x] Update ScrollBackgroundTransition to light color palette
- [x] Update all section components (Hero, About, Services, KeySectors, Infrastructure, Statistics, Dispatches, Clients, Certifications, Contact) to light backgrounds
- [x] Update Header and Footer to light theme
- [x] Update Gallery and Careers pages to light theme
- [x] Ensure all scroll animations and gradients still work
- [x] Restart server to clear stale 'apply' reserved word error
- [x] TypeScript check passes with zero errors
- [x] All tests passing

## Fix Scroll Animations & Transitions
- [x] Remove uncanny parallax effects (SectionZoom, ParallaxFloat)
- [x] Simplify scroll-linked animations — reduce scale/transform intensity
- [x] Improve easing curves for smoother motion
- [x] Fix ScrollBackgroundTransition for seamless blending
- [x] Ensure all section transitions feel natural and polished

## Gallery & Careers Light Theme + Parallax
- [x] Convert Gallery page to light theme (white bg, black/red text)
- [x] Convert Careers page to light theme (white bg, black/red text)
- [x] Add smooth parallax scroll effects between homepage sections (ParallaxDivider with gradient/geometric/wave variants)
- [x] Test all pages and verify build

## Parallax Pixel Stars on Infrastructure Section
- [x] Add CSS parallax pixel stars animation to Infrastructure section (matching white/red theme)
- [x] Remove video background from Infrastructure section, keep only parallax stars
- [x] Add parallax pixel stars to all homepage sections except Key Sectors
- [x] Remove parallax pixel stars from Hero section

## Google Maps Script Loading Error Fix
- [x] Fix Google Maps script loading error (verify API key and improve error handling)
