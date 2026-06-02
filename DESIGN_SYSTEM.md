# APCPL Redesign - Design System & Visual Direction

## 1. DESIGN PHILOSOPHY

**Core Concept:** Premium Industrial + Electrical Engineering Aesthetic

The redesigned website embodies the sophistication and reliability of a world-class electrical engineering company. The design combines clean modernism with subtle technical visual language, creating an atmosphere of trust, competence, and innovation.

**Key Principles:**
- **Elegance through Simplicity:** Clean grid layouts, generous whitespace, and refined typography
- **Technical Identity:** Subtle circuit patterns, power flow visualizations, and energy glow effects
- **Professional Authority:** Strong visual hierarchy, premium color palette, and confident typography
- **Dynamic Yet Stable:** Smooth animations and micro-interactions without overwhelming the user
- **Accessibility First:** High contrast ratios, readable fonts, and keyboard-friendly interactions

---

## 2. COLOR PALETTE

### Primary Colors

| Color | Hex | Usage | Purpose |
|-------|-----|-------|---------|
| Deep Electric Blue | `#0F3A7D` | Primary brand color, headers, CTAs | Conveys trust, technology, and power |
| Graphite | `#1F2937` | Text, dark backgrounds, accents | Professional, grounded, readable |
| Pure White | `#FFFFFF` | Backgrounds, cards, text | Clean, premium, breathing room |
| Slate Gray | `#F3F4F6` | Subtle backgrounds, dividers | Soft contrast without harshness |

### Accent Colors

| Color | Hex | Usage | Purpose |
|-------|-----|-------|---------|
| Energy Blue | `#0EA5E9` | Links, hover states, highlights | Electrical energy, attention |
| Glow Cyan | `#06B6D4` | Animations, power flow effects | Energy visualization, motion |
| Accent Orange | `#F97316` | CTAs, important highlights | Warmth, urgency, action |
| Success Green | `#10B981` | Positive states, certifications | Trust, quality, achievement |

### Semantic Colors

| Semantic | Light Mode | Dark Mode | Usage |
|----------|-----------|----------|-------|
| Background | `#FFFFFF` | `#0F1419` | Page backgrounds |
| Foreground | `#1F2937` | `#F3F4F6` | Primary text |
| Card | `#F9FAFB` | `#1A1F2E` | Card backgrounds |
| Border | `#E5E7EB` | `#374151` | Dividers, borders |
| Muted | `#6B7280` | `#9CA3AF` | Secondary text |

---

## 3. TYPOGRAPHY SYSTEM

### Font Stack

```css
/* Headings - Premium, Technical */
font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
font-weight: 700 (bold), 600 (semibold);

/* Body Text - Clear, Professional */
font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
font-weight: 400 (regular), 500 (medium);

/* Code/Technical - Monospace */
font-family: 'Fira Code', 'Monaco', monospace;
```

### Type Scale

| Element | Size | Weight | Line Height | Letter Spacing | Usage |
|---------|------|--------|-------------|----------------|-------|
| H1 (Hero) | 56px | 700 | 1.2 | -0.02em | Main page heading |
| H2 (Section) | 42px | 700 | 1.3 | -0.01em | Section titles |
| H3 (Subsection) | 32px | 600 | 1.4 | 0 | Subsection titles |
| H4 (Card Title) | 24px | 600 | 1.4 | 0 | Card headings |
| Body Large | 18px | 400 | 1.6 | 0 | Large body text |
| Body Regular | 16px | 400 | 1.6 | 0 | Standard body text |
| Body Small | 14px | 400 | 1.5 | 0 | Secondary text |
| Label | 12px | 600 | 1.5 | 0.05em | Labels, badges |

---

## 4. SPACING SYSTEM

**Base Unit:** 4px

| Scale | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight spacing, icon gaps |
| sm | 8px | Small gaps, padding |
| md | 12px | Standard padding |
| lg | 16px | Component padding |
| xl | 24px | Section spacing |
| 2xl | 32px | Large section spacing |
| 3xl | 48px | Hero spacing |
| 4xl | 64px | Major section gaps |

---

## 5. COMPONENT DESIGN TOKENS

### Buttons

**Primary Button (CTA)**
- Background: Deep Electric Blue (`#0F3A7D`)
- Text: White
- Padding: 12px 24px
- Border Radius: 6px
- Hover: Darker blue with shadow
- Active: Pressed state with reduced shadow
- Transition: 200ms ease-out

**Secondary Button**
- Background: Transparent
- Border: 2px Energy Blue (`#0EA5E9`)
- Text: Energy Blue
- Padding: 12px 24px
- Hover: Light blue background
- Transition: 200ms ease-out

### Cards

- Background: White or Slate Gray (`#F3F4F6`)
- Border Radius: 8px
- Box Shadow: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)
- Hover Shadow: 0 10px 25px rgba(0,0,0,0.1)
- Transition: 300ms ease-out
- Padding: 24px

### Input Fields

- Border: 1px solid `#E5E7EB`
- Border Radius: 6px
- Padding: 10px 12px
- Font Size: 16px
- Focus: Blue border (`#0EA5E9`), shadow glow
- Transition: 150ms ease-out

---

## 6. ANIMATION & MOTION

### Transition Timing

| Duration | Usage |
|----------|-------|
| 150ms | Micro-interactions (hover, focus) |
| 200ms | Button states, color changes |
| 300ms | Card hover, expand/collapse |
| 500ms | Page transitions, major reveals |
| 800ms | Scroll animations, hero effects |

### Easing Functions

```css
/* Standard easing */
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Key Animation Types

1. **Power Flow Animation:** Animated circuit lines with glowing endpoints (hero section)
2. **Energy Pulse:** Subtle glow expanding from center (accent elements)
3. **Line Draw:** SVG path animation revealing lines (dividers, icons)
4. **Fade In:** Opacity transition on scroll (content reveal)
5. **Slide Up:** Transform Y translation on scroll (card entrance)
6. **Hover Lift:** Transform scale and shadow on hover (interactive cards)
7. **Number Counter:** Animated number increment (statistics)

---

## 7. VISUAL ELEMENTS

### Grid System

- **Desktop:** 12-column grid with 24px gutter
- **Tablet:** 8-column grid with 20px gutter
- **Mobile:** 4-column grid with 16px gutter
- **Max Width:** 1400px with responsive padding

### Borders & Dividers

- **Subtle Border:** 1px solid `#E5E7EB`
- **Accent Border:** 2px solid Energy Blue (`#0EA5E9`)
- **Divider:** 1px gradient from transparent to border color
- **Border Radius:** 6px (small), 8px (medium), 12px (large)

### Shadows

```css
/* Elevation system */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
--shadow-glow: 0 0 20px rgba(14, 165, 233, 0.3);
```

### Icons

- **Style:** Outline style, consistent stroke weight (2px)
- **Size Scale:** 16px, 20px, 24px, 32px, 48px
- **Color:** Inherit from text color or use accent colors
- **Library:** Lucide React for consistency

---

## 8. ELECTRICAL ENGINEERING VISUAL LANGUAGE

### Circuit Pattern Background

- Subtle grid of circuit nodes (circles) with connecting lines
- Opacity: 3-5% to avoid overwhelming content
- Color: Gradient from Deep Electric Blue to Graphite
- Used in: Hero section, section dividers

### Power Flow Animation

- Animated lines flowing from left to right (representing power distribution)
- Glow effect following the line (Glow Cyan color)
- Used in: Hero section, service cards on hover
- Duration: 3-4 seconds, continuous loop

### Energy Glow Accents

- Subtle radial gradient glow around key elements
- Color: Glow Cyan (`#06B6D4`) with 20-30% opacity
- Used in: Buttons, important metrics, accent points

### Blueprint Feel

- Dark background with light lines and text
- Used in: Infrastructure section, technical details
- Creates visual contrast and technical aesthetic

---

## 9. RESPONSIVE DESIGN BREAKPOINTS

| Device | Width | Columns | Padding |
|--------|-------|---------|---------|
| Mobile | 320px - 640px | 4 | 16px |
| Tablet | 641px - 1024px | 8 | 20px |
| Desktop | 1025px - 1400px | 12 | 24px |
| Large | 1401px+ | 12 | 32px |

---

## 10. ACCESSIBILITY STANDARDS

- **Color Contrast:** WCAG AA minimum (4.5:1 for text)
- **Focus Indicators:** Visible 2px outline in Energy Blue
- **Font Size:** Minimum 16px for body text
- **Line Height:** Minimum 1.5 for readability
- **Interactive Elements:** Minimum 44px touch target
- **Alt Text:** Descriptive for all images
- **Semantic HTML:** Proper heading hierarchy, ARIA labels where needed

---

## 11. IMPLEMENTATION NOTES

### Tailwind CSS Configuration

```javascript
// Custom theme colors
theme: {
  colors: {
    'electric-blue': '#0F3A7D',
    'graphite': '#1F2937',
    'energy-blue': '#0EA5E9',
    'glow-cyan': '#06B6D4',
    'accent-orange': '#F97316',
    'slate-gray': '#F3F4F6',
  },
  spacing: {
    // Base 4px scale
  },
  fontSize: {
    // Type scale as defined above
  },
}
```

### CSS Variables for Dynamic Theming

```css
:root {
  --color-primary: #0F3A7D;
  --color-accent: #0EA5E9;
  --color-glow: #06B6D4;
  --shadow-glow: 0 0 20px rgba(14, 165, 233, 0.3);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## 12. DESIGN CONSISTENCY CHECKLIST

- [ ] All headings use Inter font with proper weight
- [ ] All body text uses 16px minimum size
- [ ] All interactive elements have hover states
- [ ] All animations use defined easing and duration
- [ ] All colors meet WCAG AA contrast standards
- [ ] All spacing follows 4px base unit
- [ ] All cards use consistent shadow and border radius
- [ ] All buttons have consistent padding and height
- [ ] All icons use consistent stroke weight
- [ ] All sections have proper whitespace
