---
name: Premium Industrial
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#37393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c8c6c5'
  primary: '#c8c6c5'
  on-primary: '#313030'
  primary-container: '#1a1a1a'
  on-primary-container: '#848282'
  inverse-primary: '#5f5e5e'
  secondary: '#b6c4ff'
  on-secondary: '#002780'
  secondary-container: '#0356ff'
  on-secondary-container: '#e4e7ff'
  tertiary: '#c6c6c6'
  on-tertiary: '#2f3131'
  tertiary-container: '#191a1b'
  on-tertiary-container: '#828383'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#dce1ff'
  secondary-fixed-dim: '#b6c4ff'
  on-secondary-fixed: '#001551'
  on-secondary-fixed-variant: '#0039b3'
  tertiary-fixed: '#e3e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
  carbon-steel: '#121212'
  tech-blue-glow: rgba(0, 85, 255, 0.4)
  silver-border: rgba(192, 192, 192, 0.2)
  glass-surface: rgba(255, 255, 255, 0.05)
typography:
  display-hero:
    fontFamily: Inter
    fontSize: 84px
    fontWeight: '800'
    lineHeight: 90%
    letterSpacing: -0.04em
  display-hero-mobile:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 100%
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  technical-label:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1440px
  gutter: 24px
  section-gap-lg: 160px
  section-gap-sm: 80px
  bento-gap: 16px
---

## Brand & Style

This design system embodies the "Industrial Bridge"—a sophisticated B2B aesthetic that connects massive industrial capacity with high-level consultative expertise. The brand personality is authoritative, technical, and forward-leaning, moving away from generic corporate visuals toward a high-impact, cinematic "Premium Tech" persona.

The visual direction combines **Minimalism** with **Glassmorphism** and **Technical Line Work**. It utilizes heavy whitespace to provide "visual breathing room" (respiro visual) for complex technical data, while employing translucent layers and subtle gradients to mimic the industrial materials the company represents (films, resins, and polymers). The emotional response should be one of "Technical Precision" and "Unshakable Trust," achieved through a dominant dark-mode aesthetic for high-impact sections and high-contrast white surfaces for information-dense technical specifications.

## Colors

The color palette is rooted in industrial sobriety. **Deep Graphite (#1A1A1A)** serves as the primary foundation, creating a "Carbon/Steel" backdrop that establishes authority. **Tech Blue (#0055FF)** is the surgical accent color, used exclusively for critical actions, interactive highlights, and "connection lines" that guide the user's eye through the value chain.

The system utilizes a dual-mode rhythm:
- **Dark Mode (Default):** Used for Hero sections, brand storytelling, and "Premium" consultative areas. It utilizes `carbon-steel` for depth and `tech-blue-glow` for interactive spotlights.
- **Light Sections:** Strategically injected for technical catalogs and specifications to ensure maximum legibility, using `neutral-white` backgrounds with `silver-border` dividers.

Gradients should be used sparingly, primarily as radial "Aurora" glows behind key cards or following the cursor to provide a sense of technical energy.

## Typography

The typography system conveys precision and modernity. **Inter** is the primary typeface for its neutral, highly legible, and "engineered" appearance. For headlines, tight letter-spacing and heavy weights create an impactful, authoritative presence. 

**JetBrains Mono** is introduced as a secondary label font to emphasize the "Technical/Industrial" nature of the data, used for specifications, material codes, and small metadata. 

**Kinetic Behavior:**
- **Text Reveal:** Large headlines should employ vertical displacement with a subtle blur-to-focus animation upon scroll.
- **High-Contrast Hierarchy:** Use `Metallic Silver` for sub-headlines or section labels to distinguish them from the primary `Tech White` body text on dark backgrounds.

## Layout & Spacing

The design system utilizes a **Bento Grid** philosophy for organizing high-density service information. This allows for a mix of different content sizes (e.g., a large 3D render of a PET bottle next to two smaller cards detailing material specs).

**Grid Model:**
- **Desktop:** 12-column fluid grid with a 1440px max-width. Sections are separated by generous gaps (`section-gap-lg`) to ensure the "Industrial Bridge" feel doesn't become cluttered.
- **Bento Logic:** Components within a section should use a 16px or 24px gap, aligning to a strict geometric rhythm.
- **Responsive Behavior:** On mobile, Bento grids collapse into a single-column stack or horizontal carousels. Sticky side-by-side layouts (text fixed, images scrolling) must revert to a standard vertical flow on screens smaller than 1024px.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Selective Glassmorphism**. Unlike standard web designs that use soft shadows, this system uses light and transparency to suggest depth.

- **Surface Strategy:** Backgrounds are `Deep Graphite`. Cards sit on top using a slightly lighter `Carbon/Steel` or a semi-transparent `glass-surface` with a `backdrop-filter: blur(12px)`.
- **Spotlight Effect:** Use a radial gradient (Tech Blue at 5% opacity) that follows the cursor. When the cursor hovers over a card, the `silver-border` should transition to a `Tech Blue` luminous border.
- **Industrial Parallax:** Layers of technical film textures should move at different speeds during scroll to create a sense of physical material depth.

## Shapes

The shape language is "Soft-Industrial." While the grid is rigid and geometric, UI elements have a subtle `0.25rem` (4px) or `0.5rem` (8px) radius to feel modern and accessible. 

- **Primary Cards:** Use `rounded-lg` (8px) for a balanced professional look.
- **Interactive Tags/Chips:** Use pill-shaped (full radius) for high contrast against the rectangular grid.
- **Technical Lines:** All connection lines and dividers are sharp, 1px strokes, reinforcing the blueprint/engineering aesthetic.

## Components

**Premium Cards**
- **Base:** `glass-surface` with a 1px `silver-border`.
- **Hover State:** Border color shifts to `Tech Blue` with a subtle inner glow (`box-shadow: inset 0 0 10px tech-blue-glow`).
- **Content:** Cinematic imagery of industrial materials (e.g., side-lit PET bottles or metallic rolls) should occupy at least 50% of the card area.

**Buttons**
- **Primary:** Solid `Tech Blue` with white text. Apply a "Magnetic" interaction (2px displacement toward cursor).
- **Secondary:** Ghost style with `silver-border`. On hover, the border glows blue and the background becomes semi-transparent blue.

**Technical Accordions**
- Specifically for material specs (BOPP, PEAD). Use `JetBrains Mono` for labels. The transition should be a smooth "slide and fade," revealing data-rich tables or bullet points.

**Connection Lines (The "Blue Line")**
- A recurring 1px `Tech Blue` line that "draws" itself as the user scrolls, connecting different Bento grid blocks to symbolize the company's "Consultative Bridge" role.

**Input Fields**
- Dark mode optimized. Solid `carbon-steel` background with a `silver-border` that glows `Tech Blue` on focus. No drop shadows; focus is indicated by light and color.